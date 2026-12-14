plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "org.pocketuniverse.plauderpanda"
    compileSdk = 35

    defaultConfig {
        applicationId = "org.pocketuniverse.plauderpanda"
        minSdk = 26
        targetSdk = 35
        versionCode = 11
        versionName = "1.1.0"
    }

    signingConfigs {
        // 仅用于可复现的测试签名；存在项目本地 keystore 时使用它，否则回退到 debug 签名。
        // 正式发布请由项目方提供自己的 release 密钥（见 README §4）。
        create("devRelease") {
            storeFile = file("../keystore/plauderpanda-dev.jks")
            storePassword = "plauderpanda-dev"
            keyAlias = "plauderpanda"
            keyPassword = "plauderpanda-dev"
        }
    }

    buildTypes {
        debug {
            applicationIdSuffix = ".debug"
            versionNameSuffix = "-debug"
        }
        release {
            isMinifyEnabled = false
            signingConfig = if (file("../keystore/plauderpanda-dev.jks").exists()) {
                signingConfigs.getByName("devRelease")
            } else {
                signingConfigs.getByName("debug")
            }
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    packaging {
        resources.excludes += setOf("META-INF/*.kotlin_module")
    }
}
