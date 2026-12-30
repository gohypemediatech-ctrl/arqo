import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto('http://localhost:3005', { waitUntil: 'networkidle' });
  const values = () => page.locator('[data-odometer]').allTextContents();
  assert.deepEqual(await values(), ['0', '00', '0']);
  await page.locator('.figures__list').scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  const midway = await values();
  assert.ok(Number(midway[0]) > 0 && Number(midway[0]) < 2016);
  await page.waitForTimeout(1800);
  const final = await values();
  assert.deepEqual(final, ['2016', '04', '50\u202f000']);
  await page.locator('.hero').scrollIntoViewIfNeeded();
  await page.locator('.figures__list').scrollIntoViewIfNeeded();
  assert.deepEqual(await values(), final);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload({ waitUntil: 'networkidle' });
  assert.deepEqual(await values(), final);
  console.log('PASS: starts at zero, counts up on entry, preserves final formatting, runs once, and respects reduced motion.');
} finally { await browser.close(); }
