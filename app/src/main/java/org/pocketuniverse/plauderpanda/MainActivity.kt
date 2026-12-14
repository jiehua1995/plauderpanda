package org.pocketuniverse.plauderpanda

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.app.AlertDialog
import android.content.Intent
import android.content.pm.PackageManager
import android.app.NotificationManager
import android.content.Context
import android.media.AudioFormat
import android.media.AudioManager
import android.media.AudioRecord
import android.media.MediaPlayer
import android.media.MediaRecorder
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.VibrationEffect
import android.os.Vibrator
import android.provider.Settings
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import android.util.Log
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.io.RandomAccessFile
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * Plauderpanda Android 外壳。
 *
 * 设计原则：
 * 1. 应用不申请 INTERNET 权限，所有教学内容与学习记录都留在本机。
 * 2. WebView 只允许加载 APK 内 assets/web 下的本地页面，外部导航一律拦截。
 * 3. 学习状态由原生层做原子写入（临时文件 + 备份），避免 WebView 存储被清理导致进度丢失。
 * 4. 德语发音使用系统 TextToSpeech；设备缺少德语语音包时明确告知用户，绝不假装有音频。
 */
class MainActivity : Activity() {

    private lateinit var webView: WebView
    private lateinit var rootView: FrameLayout
    private lateinit var bridge: NativeBridge
    private var tts: TextToSpeech? = null

    @Volatile
    private var ttsReady = false

    @Volatile
    private var ttsLanguageOk = false

    private var pendingExportJson: String? = null
    private var importedJson: String? = null
    private var lastBackPressAt = 0L

    private var audioRecord: AudioRecord? = null
    private var recordThread: Thread? = null
    @Volatile
    private var recordStopRequested = false
    private var player: MediaPlayer? = null
    private var recordStartedAt = 0L

    companion object {
        private const val TAG = "Plauderpanda"
        private const val START_URL = "file:///android_asset/web/index.html"
        private const val ASSET_PREFIX = "file:///android_asset/web/"
        private const val REQ_EXPORT = 1001
        private const val REQ_IMPORT = 1002
        private const val REQ_MIC = 1003
        private const val MAX_STATE_BYTES = 8 * 1024 * 1024
        private const val MAX_IMPORT_BYTES = 24 * 1024 * 1024
        private const val REC_SAMPLE_RATE = 16000
    }

    /* ---------- 发音教室：本地录音与回放（不上传、不自动导出） ---------- */
    private fun recordingFile(): File = File(filesDir, "pron_take.wav")

    private fun hasMicPermission(): Boolean =
        checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED

    private fun stopPlaybackInternal() {
        val p = player
        player = null
        try { p?.stop() } catch (e: Exception) {}
        try { p?.release() } catch (e: Exception) {}
    }

    private fun writeWavHeader(file: File, dataBytes: Long) {
        val raf = RandomAccessFile(file, "rw")
        try {
            val header = ByteBuffer.allocate(44).order(ByteOrder.LITTLE_ENDIAN)
            header.put("RIFF".toByteArray(Charsets.US_ASCII))
            header.putInt((36 + dataBytes).toInt())
            header.put("WAVE".toByteArray(Charsets.US_ASCII))
            header.put("fmt ".toByteArray(Charsets.US_ASCII))
            header.putInt(16)
            header.putShort(1.toShort())
            header.putShort(1.toShort())
            header.putInt(REC_SAMPLE_RATE)
            header.putInt(REC_SAMPLE_RATE * 2)
            header.putShort(2.toShort())
            header.putShort(16.toShort())
            header.put("data".toByteArray(Charsets.US_ASCII))
            header.putInt(dataBytes.toInt())
            raf.seek(0)
            raf.write(header.array())
        } finally {
            try { raf.close() } catch (e: Exception) {}
        }
    }

    private fun stopRecordingInternal(): JSONObject {
        val rec = audioRecord
        if (rec == null) return JSONObject().put("ok", false).put("error", "not_recording")
        recordStopRequested = true
        try { rec.stop() } catch (e: Exception) {}
        try { recordThread?.join(1200) } catch (e: InterruptedException) {}
        try { rec.release() } catch (e: Exception) {}
        audioRecord = null
        recordThread = null
        val ms = if (recordStartedAt > 0) (System.currentTimeMillis() - recordStartedAt) else 0
        recordStartedAt = 0
        val f = recordingFile()
        val json = JSONObject()
        if (f.exists() && f.length() > 44) {
            json.put("ok", true).put("size", f.length()).put("ms", ms)
        } else {
            if (f.exists()) f.delete()
            json.put("ok", false).put("error", "stop_failed")
        }
        return json
    }

    private fun startRecordingInternal(): JSONObject {
        val json = JSONObject()
        if (!hasMicPermission()) return json.put("ok", false).put("error", "permission")
        if (audioRecord != null) return json.put("ok", false).put("error", "busy")
        stopPlaybackInternal()
        val f = recordingFile()
        if (f.exists()) f.delete()
        val minBuf = AudioRecord.getMinBufferSize(
            REC_SAMPLE_RATE,
            AudioFormat.CHANNEL_IN_MONO,
            AudioFormat.ENCODING_PCM_16BIT
        )
        if (minBuf <= 0) return json.put("ok", false).put("error", "audio_init")
        val rec = try {
            AudioRecord(
                MediaRecorder.AudioSource.MIC,
                REC_SAMPLE_RATE,
                AudioFormat.CHANNEL_IN_MONO,
                AudioFormat.ENCODING_PCM_16BIT,
                Math.max(minBuf * 2, 4096)
            )
        } catch (e: Exception) {
            Log.e(TAG, "录音初始化失败", e)
            return json.put("ok", false).put("error", e.message ?: "init_failed")
        }
        if (rec.state != AudioRecord.STATE_INITIALIZED) {
            try { rec.release() } catch (e: Exception) {}
            return json.put("ok", false).put("error", "init_failed")
        }
        recordStopRequested = false
        recordStartedAt = System.currentTimeMillis()
        audioRecord = rec
        val th = Thread {
            var dataBytes = 0L
            try {
                FileOutputStream(f).use { fos ->
                    fos.write(ByteArray(44))
                    val buf = ByteArray(2048)
                    while (!recordStopRequested) {
                        val n = rec.read(buf, 0, buf.size)
                        if (n > 0) {
                            fos.write(buf, 0, n)
                            dataBytes += n
                        } else if (n < 0) break
                    }
                    fos.flush()
                }
                if (dataBytes > 0) writeWavHeader(f, dataBytes)
            } catch (e: Exception) {
                Log.e(TAG, "录音写入失败", e)
            }
        }
        recordThread = th
        return try {
            rec.startRecording()
            th.start()
            json.put("ok", true)
        } catch (e: Exception) {
            Log.e(TAG, "录音启动失败", e)
            audioRecord = null
            recordThread = null
            recordStartedAt = 0
            try { rec.release() } catch (ex: Exception) {}
            if (f.exists()) f.delete()
            json.put("ok", false).put("error", e.message ?: "start_failed")
        }
    }

    private fun playRecordingInternal(): JSONObject {
        val json = JSONObject()
        val f = recordingFile()
        if (!f.exists() || f.length() == 0L) return json.put("ok", false).put("error", "no_file")
        stopPlaybackInternal()
        return try {
            val p = MediaPlayer()
            p.setDataSource(f.absolutePath)
            p.setOnCompletionListener {
                stopPlaybackInternal()
                notifyJs("PP.onRecordingPlayback && PP.onRecordingPlayback(false)")
            }
            p.setOnErrorListener { _, _, _ ->
                stopPlaybackInternal()
                notifyJs("PP.onRecordingPlayback && PP.onRecordingPlayback(false)")
                true
            }
            p.prepare()
            p.start()
            player = p
            json.put("ok", true).put("ms", p.duration)
        } catch (e: Exception) {
            Log.e(TAG, "录音回放失败", e)
            stopPlaybackInternal()
            json.put("ok", false).put("error", e.message ?: "play_failed")
        }
    }

    private fun recordingInfoInternal(): JSONObject {
        val f = recordingFile()
        val json = JSONObject()
        val exists = f.exists() && f.length() > 0
        json.put("exists", exists)
        json.put("size", if (exists) f.length() else 0L)
        json.put("mtime", if (exists) f.lastModified() else 0L)
        json.put("recording", audioRecord != null)
        json.put("playing", player != null)
        return json
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        window.statusBarColor = 0xFFF7F3EA.toInt()
        window.navigationBarColor = 0xFFF7F3EA.toInt()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            window.decorView.systemUiVisibility = window.decorView.systemUiVisibility or
                android.view.View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or
                android.view.View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR
        }

        rootView = FrameLayout(this)
        rootView.setBackgroundColor(0xFFF7F3EA.toInt())
        webView = WebView(this)
        webView.setBackgroundColor(0xFFF7F3EA.toInt())
        rootView.addView(
            webView,
            FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
        )
        setContentView(rootView)

        configureWebView()
        bridge = NativeBridge()
        webView.addJavascriptInterface(bridge, "PlauderpandaNative")
        initTts()
        webView.loadUrl(START_URL)
    }

    private fun configureWebView() {
        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.allowFileAccess = false
        settings.allowContentAccess = false
        settings.setAllowFileAccessFromFileURLs(false)
        settings.setAllowUniversalAccessFromFileURLs(false)
        settings.mediaPlaybackRequiresUserGesture = false
        settings.setSupportZoom(false)
        settings.builtInZoomControls = false
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        // 保持系统字体缩放能力，方便大字号用户
        settings.textZoom = 100
        if (BuildConfig.DEBUG) {
            WebView.setWebContentsDebuggingEnabled(true)
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onConsoleMessage(msg: android.webkit.ConsoleMessage): Boolean {
                Log.d(TAG, "[web] ${msg.message()} @${msg.sourceId()}:${msg.lineNumber()}")
                return true
            }
        }

        webView.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                return !isLocalUrl(request.url.toString())
            }

            @Deprecated("兼容旧 WebView")
            override fun shouldOverrideUrlLoading(view: WebView, url: String): Boolean {
                return !isLocalUrl(url)
            }

            override fun onPageFinished(view: WebView, url: String) {
                super.onPageFinished(view, url)
                // 页面加载完成后主动触发一次保存，确保首次启动也落盘
                view.evaluateJavascript("window.PP && PP.onReady && PP.onReady()", null)
            }
        }
    }

    private fun isLocalUrl(url: String): Boolean {
        return url.startsWith(ASSET_PREFIX) || url == START_URL
    }

    private fun initTts() {
        tts = TextToSpeech(this) { status ->
            if (status == TextToSpeech.SUCCESS) {
                val engine = tts
                if (engine != null) {
                    val result = engine.setLanguage(Locale.GERMANY)
                    ttsLanguageOk = result != TextToSpeech.LANG_MISSING_DATA &&
                        result != TextToSpeech.LANG_NOT_SUPPORTED
                    if (!ttsLanguageOk) {
                        // 退一步尝试通用德语
                        val fallback = engine.setLanguage(Locale.GERMAN)
                        ttsLanguageOk = fallback != TextToSpeech.LANG_MISSING_DATA &&
                            fallback != TextToSpeech.LANG_NOT_SUPPORTED
                    }
                    engine.setSpeechRate(0.95f)
                    engine.setPitch(1.0f)
                    engine.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                        override fun onStart(utteranceId: String?) {}
                        override fun onDone(utteranceId: String?) {}
                        @Deprecated("兼容旧 API")
                        override fun onError(utteranceId: String?) {
                            Log.w(TAG, "TTS utterance error: $utteranceId")
                        }
                    })
                    ttsReady = true
                }
            } else {
                Log.w(TAG, "TTS 初始化失败: $status")
                ttsReady = false
            }
        }
    }

    private fun speakGerman(text: String, rate: Float) {
        val engine = tts ?: return
        if (!ttsReady) return
        val safeRate = rate.coerceIn(0.5f, 1.3f)
        engine.setSpeechRate(safeRate)
        engine.speak(text, TextToSpeech.QUEUE_FLUSH, null, "pp-${System.currentTimeMillis()}")
    }

    /** 勿扰模式（含静音/仅闹钟/优先模式）时不触发触感反馈 */
    private fun isDndOrSilent(): Boolean {
        return try {
            val nm = getSystemService(Context.NOTIFICATION_SERVICE) as? NotificationManager
            val filter = nm?.currentInterruptionFilter ?: NotificationManager.INTERRUPTION_FILTER_ALL
            when (filter) {
                NotificationManager.INTERRUPTION_FILTER_ALL -> false
                NotificationManager.INTERRUPTION_FILTER_PRIORITY,
                NotificationManager.INTERRUPTION_FILTER_NONE,
                NotificationManager.INTERRUPTION_FILTER_ALARMS -> true
                else -> {
                    val zen = try {
                        Settings.Global.getInt(contentResolver, "zen_mode", 0)
                    } catch (e: Exception) { 0 }
                    if (zen != 0) true else {
                        val am = getSystemService(Context.AUDIO_SERVICE) as? AudioManager
                        am != null && am.ringerMode != AudioManager.RINGER_MODE_NORMAL
                    }
                }
            }
        } catch (e: Exception) {
            false
        }
    }

    private fun hapticInternal(kind: String): Boolean {
        if (isDndOrSilent()) return false
        val v = getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator ?: return false
        if (!v.hasVibrator()) return false
        return try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                val effect: VibrationEffect = when (kind) {
                    "success" -> VibrationEffect.createWaveform(longArrayOf(0, 12, 36, 18), intArrayOf(0, 110, 0, 80), -1)
                    "warn" -> VibrationEffect.createWaveform(longArrayOf(0, 16, 42, 16), intArrayOf(0, 90, 0, 70), -1)
                    "page" -> VibrationEffect.createOneShot(12, 80)
                    "light" -> VibrationEffect.createOneShot(6, 50)
                    "tap" -> VibrationEffect.createOneShot(9, 65)
                    else -> VibrationEffect.createOneShot(8, 55)
                }
                v.vibrate(effect)
            } else {
                @Suppress("DEPRECATION")
                v.vibrate(if (kind == "success" || kind == "warn") 20L else 10L)
            }
            true
        } catch (e: Exception) {
            Log.w(TAG, "震动失败: ${e.message}")
            false
        }
    }

    private fun stateFile(): File = File(filesDir, "learner_state.json")
    private fun backupFile(): File = File(filesDir, "learner_state.bak.json")

    @Synchronized
    private fun saveState(json: String): Boolean {
        if (json.toByteArray().size > MAX_STATE_BYTES) {
            Log.w(TAG, "拒绝保存：状态过大")
            return false
        }
        // 基本 JSON 校验，防止半截写入污染主文件
        try {
            JSONObject(json)
        } catch (e: Exception) {
            Log.w(TAG, "拒绝保存：状态不是合法 JSON")
            return false
        }
        return try {
            val tmp = File(filesDir, "learner_state.tmp")
            tmp.writeText(json)
            val main = stateFile()
            if (main.exists()) {
                main.copyTo(backupFile(), overwrite = true)
            }
            val ok = tmp.renameTo(main)
            if (!ok) {
                tmp.copyTo(main, overwrite = true)
                tmp.delete()
            }
            true
        } catch (e: Exception) {
            Log.e(TAG, "保存状态失败", e)
            false
        }
    }

    private fun loadState(): String? {
        val candidates = listOf(stateFile(), backupFile())
        for (file in candidates) {
            if (!file.exists()) continue
            try {
                val text = file.readText()
                if (text.isBlank()) continue
                JSONObject(text) // 校验可解析
                return text
            } catch (e: Exception) {
                Log.w(TAG, "状态文件损坏，尝试下一个: ${file.name}", e)
            }
        }
        return null
    }

    inner class NativeBridge {

        @JavascriptInterface
        fun speak(text: String, rate: Double) {
            val r = rate.toFloat()
            runOnUiThread { speakGerman(text, r) }
        }

        @JavascriptInterface
        fun stopSpeak() {
            runOnUiThread { tts?.stop() }
        }

        @JavascriptInterface
        fun ttsStatus(): String {
            val engine = tts
            val json = JSONObject()
            json.put("ready", ttsReady)
            json.put("german", ttsLanguageOk)
            json.put("engine", engine?.engines?.firstOrNull()?.name ?: "system")
            return json.toString()
        }

        @JavascriptInterface
        fun saveState(json: String): Boolean = this@MainActivity.saveState(json)

        @JavascriptInterface
        fun loadState(): String? = this@MainActivity.loadState()

        @JavascriptInterface
        fun exportBackup(json: String, suggestedName: String): Boolean {
            return runOnUiThreadBlocking {
                if (json.toByteArray().size > MAX_STATE_BYTES) {
                    Toast.makeText(this@MainActivity, "备份过大，已取消", Toast.LENGTH_SHORT).show()
                    false
                } else {
                    pendingExportJson = json
                    val name = if (suggestedName.endsWith(".json")) suggestedName else "$suggestedName.json"
                    val intent = Intent(Intent.ACTION_CREATE_DOCUMENT).apply {
                        addCategory(Intent.CATEGORY_OPENABLE)
                        type = "application/json"
                        putExtra(Intent.EXTRA_TITLE, name)
                    }
                    startActivityForResult(intent, REQ_EXPORT)
                    true
                }
            }
        }

        @JavascriptInterface
        fun importBackup(): Boolean {
            return runOnUiThreadBlocking {
                val intent = Intent(Intent.ACTION_OPEN_DOCUMENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = "*/*"
                }
                startActivityForResult(intent, REQ_IMPORT)
                true
            }
        }

        @JavascriptInterface
        fun readImportedBackup(): String {
            val data = importedJson ?: ""
            importedJson = null
            return data
        }

        /** 同步系统栏与原生根背景到当前网页主题，避免深色模式边缘闪白 */
        @JavascriptInterface
        fun setSystemBars(dark: Boolean) {
            runOnUiThread {
                val bg = if (dark) 0xFF151C19.toInt() else 0xFFF7F3EA.toInt()
                window.statusBarColor = bg
                window.navigationBarColor = bg
                val lightFlags = android.view.View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or
                    android.view.View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR
                val current = window.decorView.systemUiVisibility
                window.decorView.systemUiVisibility = if (dark) current and lightFlags.inv() else current or lightFlags
                rootView.setBackgroundColor(bg)
                webView.setBackgroundColor(bg)
            }
        }

        @JavascriptInterface
        fun micStatus(): String {
            val json = JSONObject()
            json.put("granted", hasMicPermission())
            return json.toString()
        }

        @JavascriptInterface
        fun requestMic(): Boolean {
            if (hasMicPermission()) return true
            runOnUiThread { requestPermissions(arrayOf(Manifest.permission.RECORD_AUDIO), REQ_MIC) }
            return false
        }

        @JavascriptInterface
        fun startRecording(): String = runOnUiThreadBlocking { startRecordingInternal().toString() }

        @JavascriptInterface
        fun stopRecording(): String = runOnUiThreadBlocking { stopRecordingInternal().toString() }

        @JavascriptInterface
        fun playRecording(): String = runOnUiThreadBlocking { playRecordingInternal().toString() }

        @JavascriptInterface
        fun stopPlayback(): Boolean = runOnUiThreadBlocking {
            stopPlaybackInternal()
            true
        }

        @JavascriptInterface
        fun deleteRecording(): Boolean = runOnUiThreadBlocking {
            stopPlaybackInternal()
            if (audioRecord != null) stopRecordingInternal()
            val f = recordingFile()
            if (f.exists()) f.delete() else true
        }

        @JavascriptInterface
        fun recordingInfo(): String = recordingInfoInternal().toString()

        @JavascriptInterface
        fun appInfo(): String {
            val json = JSONObject()
            json.put("versionName", BuildConfig.VERSION_NAME)
            json.put("versionCode", BuildConfig.VERSION_CODE)
            json.put("sdk", Build.VERSION.SDK_INT)
            json.put("device", "${Build.MANUFACTURER} ${Build.MODEL}")
            return json.toString()
        }

        /** 用系统浏览器打开发布页等外部 https 链接；应用自身仍无 INTERNET 权限 */
        @JavascriptInterface
        fun openUrl(url: String): Boolean {
            if (!url.startsWith("https://")) return false
            return try {
                runOnUiThread {
                    val intent = Intent(Intent.ACTION_VIEW, android.net.Uri.parse(url))
                    startActivity(intent)
                }
                true
            } catch (e: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun haptic(kind: String): Boolean = hapticInternal(kind)

        @JavascriptInterface
        fun vibrate(ms: Int) {
            if (isDndOrSilent()) return
            val v = getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator ?: return
            val duration = ms.coerceIn(5, 120)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                v.vibrate(VibrationEffect.createOneShot(duration.toLong(), VibrationEffect.DEFAULT_AMPLITUDE))
            } else {
                @Suppress("DEPRECATION")
                v.vibrate(duration.toLong())
            }
        }

        @JavascriptInterface
        fun log(message: String) {
            Log.d(TAG, "[js] $message")
        }

        @JavascriptInterface
        fun notImplemented() = false
    }

    private fun <T> runOnUiThreadBlocking(block: () -> T): T {
        if (Thread.currentThread() == mainLooper.thread) {
            return block()
        }
        var result: T? = null
        val latch = java.util.concurrent.CountDownLatch(1)
        runOnUiThread {
            result = block()
            latch.countDown()
        }
        latch.await()
        @Suppress("UNCHECKED_CAST")
        return result as T
    }

    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == REQ_EXPORT) {
            if (resultCode == RESULT_OK && data?.data != null) {
                val uri = data.data!!
                val payload = pendingExportJson
                pendingExportJson = null
                if (payload != null) {
                    try {
                        contentResolver.openOutputStream(uri, "wt")?.use { it.write(payload.toByteArray()) }
                        Toast.makeText(this, "备份已导出", Toast.LENGTH_SHORT).show()
                        notifyJs("PP.onBackupExported && PP.onBackupExported(true)")
                    } catch (e: Exception) {
                        Log.e(TAG, "导出失败", e)
                        Toast.makeText(this, "导出失败：${e.message}", Toast.LENGTH_LONG).show()
                        notifyJs("PP.onBackupExported && PP.onBackupExported(false)")
                    }
                }
            } else {
                pendingExportJson = null
            }
        } else if (requestCode == REQ_IMPORT) {
            if (resultCode == RESULT_OK && data?.data != null) {
                val uri = data.data!!
                try {
                    val bytes = contentResolver.openInputStream(uri)?.use { it.readBytes() }
                    if (bytes == null || bytes.size > MAX_IMPORT_BYTES) {
                        Toast.makeText(this, "备份文件无效或过大", Toast.LENGTH_LONG).show()
                        notifyJs("PP.onBackupImported && PP.onBackupImported(false)")
                    } else {
                        val text = String(bytes, Charsets.UTF_8)
                        JSONObject(text) // 必须是完整 JSON
                        importedJson = text
                        notifyJs("PP.onBackupImported && PP.onBackupImported(true)")
                    }
                } catch (e: Exception) {
                    Log.e(TAG, "导入失败", e)
                    Toast.makeText(this, "导入失败：文件格式不正确", Toast.LENGTH_LONG).show()
                    notifyJs("PP.onBackupImported && PP.onBackupImported(false)")
                }
            } else {
                notifyJs("PP.onBackupImported && PP.onBackupImported(false)")
            }
        }
    }

    private fun notifyJs(js: String) {
        runOnUiThread { webView.evaluateJavascript("(function(){try{$js}catch(e){}})()", null) }
    }

    @Deprecated("Android 传统返回键处理")
    override fun onBackPressed() {
        webView.evaluateJavascript(
            "(function(){return (window.PP && PP.handleAndroidBack) ? PP.handleAndroidBack() : false})()"
        ) { result ->
            val handled = result == "true"
            if (handled) return@evaluateJavascript
            if (webView.canGoBack()) {
                webView.goBack()
                return@evaluateJavascript
            }
            val now = System.currentTimeMillis()
            if (now - lastBackPressAt < 2000) {
                finish()
            } else {
                lastBackPressAt = now
                Toast.makeText(this, "再按一次退出熊猫话匣子", Toast.LENGTH_SHORT).show()
            }
        }
    }

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == REQ_MIC) {
            val granted = grantResults.isNotEmpty() && grantResults[0] == PackageManager.PERMISSION_GRANTED
            notifyJs("PP.onMicPermission && PP.onMicPermission($granted)")
        }
    }

    override fun onPause() {
        super.onPause()
        webView.evaluateJavascript("window.PP && PP.onPause && PP.onPause()", null)
        tts?.stop()
        stopPlaybackInternal()
        if (audioRecord != null) stopRecordingInternal()
    }

    override fun onDestroy() {
        stopPlaybackInternal()
        if (audioRecord != null) stopRecordingInternal()
        tts?.shutdown()
        tts = null
        webView.destroy()
        super.onDestroy()
    }
}
