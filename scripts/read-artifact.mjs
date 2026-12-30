import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.route(/\.(mp4|webm|mov|mp3|wav)(\?|$)/i, r => r.abort());
await page.goto('https://claude.ai/artifact/WCCruHKG3Ahe5L2jiX9h7g#play-c334cbc4a9e0', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(10000);
for (const [i, frame] of page.frames().entries()) {
  const text = await frame.locator('body').innerText().catch(() => '');
  console.log('FRAME', i, frame.url(), text);
  await fs.writeFile(`.reference/artifact-frame-${i}.html`, await frame.content());
}
await page.screenshot({ path: '.reference/artifact.png', fullPage: true });
await browser.close();
