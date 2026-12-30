import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await page.goto('http://localhost:3005', { waitUntil: 'networkidle' });
await page.screenshot({ path: '.reference/local-desktop.png' });
assert.equal(await page.locator('.hero__title').count(), 1);
assert.equal(await page.locator('.hero__media img').evaluate(img => img.complete && img.naturalWidth > 0), true);
await page.locator('.scrollcue').click();
assert.ok(await page.evaluate(() => scrollY) > 500, 'Explore scrolls to the agency introduction');
await page.goto('http://localhost:3005/projects/?cat=residential', { waitUntil: 'networkidle' });
assert.equal(await page.locator('.card:not([hidden])').count(), 7);
await page.locator('[data-filter="hotel"]').click();
assert.equal(await page.locator('.card:not([hidden])').count(), 10);
assert.ok(page.url().includes('cat=hotel'));
await page.locator('[data-filter="commercial"]').click();
assert.equal(await page.locator('.card:not([hidden])').count(), 6);
await page.goBack();
assert.equal(await page.locator('[data-filter="hotel"]').getAttribute('aria-pressed'), 'true');
await page.locator('[data-filter="all"]').click();
assert.equal(await page.locator('.card:not([hidden])').count(), 22);
await page.screenshot({ path: '.reference/local-projects.png' });
await page.locator('.card').first().click();
await page.waitForLoadState('networkidle');
assert.ok(page.url().includes('/projects/balma'));
assert.ok(await page.locator('.story img').count() > 0);
await page.goto('http://localhost:3005/contact', { waitUntil: 'networkidle' });
assert.equal(await page.locator('.cform').evaluate(form => form.checkValidity()), false);
await page.locator('[name="your-name"]').fill('Test');
await page.locator('[name="your-surname"]').fill('Visitor');
await page.locator('[name="your-email"]').fill('visitor@example.com');
await page.locator('[name="your-message"]').fill('A test enquiry, not submitted.');
assert.equal(await page.locator('.cform').evaluate(form => form.checkValidity()), true);
assert.ok(await page.locator('.local-form-note').isVisible());

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, reducedMotion: 'reduce' });
mobile.on('pageerror', error => errors.push(error.message));
await mobile.goto('http://localhost:3005', { waitUntil: 'networkidle' });
assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
await mobile.screenshot({ path: '.reference/local-mobile.png' });
await mobile.locator('.burger').click();
assert.equal(await mobile.locator('.burger').getAttribute('aria-expanded'), 'true');
await mobile.locator('.nav__list a[href="/projects/"]').click();
await mobile.waitForLoadState('networkidle');
assert.ok(mobile.url().includes('/projects'));
await mobile.locator('.burger').click();
await mobile.locator('.nav__lang a').click();
await mobile.waitForLoadState('networkidle');
assert.equal(await mobile.locator('html').getAttribute('lang'), 'fr');
assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

const pages = JSON.parse(await fs.readFile('content/pages.json', 'utf8'));
for (const route of Object.keys(pages)) {
  const response = await page.request.get('http://localhost:3005' + route);
  assert.equal(response.status(), 200, route);
  for (const match of pages[route].html.matchAll(/src="(\/[^"?#]+)"/g)) {
    await fs.access('public' + match[1]);
  }
}
assert.deepEqual(errors, []);
console.log(`PASS: ${Object.keys(pages).length} routes, local images, desktop/mobile layouts, navigation, 3 project filters, history, French locale, and form validation. No browser errors.`);
await browser.close();

