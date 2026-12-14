#!/usr/bin/env node
/* 生成 README 用应用图标 assets/icon.png（与自绘熊猫形象保持一致的原创图标） */
import { chromium } from './pw/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'assets');
fs.mkdirSync(outDir, { recursive: true });
const svg = fs.readFileSync(path.join(root, 'art', 'bao-happy.svg'), 'utf8');
const dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  html, body { margin: 0; width: 512px; height: 512px; background: transparent; overflow: hidden; }
  .icon {
    width: 512px; height: 512px; border-radius: 116px;
    background:
      radial-gradient(ellipse at 28% 18%, rgba(255,255,255,.35), rgba(255,255,255,0) 58%),
      linear-gradient(155deg, #9CC896 0%, #82AE80 52%, #6C9B6F 100%);
    display: flex; align-items: center; justify-content: center;
    box-shadow: inset 0 2px 0 rgba(255,255,255,.35);
  }
  .icon img { width: 410px; height: 410px; display: block; filter: drop-shadow(0 18px 24px rgba(46,58,52,.18)); }
</style></head><body><div class="icon"><img src="${dataUrl}" alt=""></div></body></html>`;

const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.waitForTimeout(150);
await page.screenshot({ path: path.join(outDir, 'icon.png'), omitBackground: true });
await browser.close();
console.log('assets/icon.png 已生成');
