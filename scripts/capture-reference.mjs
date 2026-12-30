import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const origin = 'https://www.capezzonearchitecture.com';
const root = process.cwd();
const queue = ['/'];
const seen = new Set();
const assets = new Set();
const records = {};
await fs.mkdir('content', { recursive: true });
function download(url, output) {
  execFileSync('curl.exe', ['--fail', '--silent', '--show-error', '--location', '--max-time', '60', url, '-o', output], { stdio: 'pipe' });
}
while (queue.length) {
  const route = queue.shift();
  if (seen.has(route)) continue;
  seen.add(route);
  const filename = path.join(root, '.reference', `${route.replaceAll('/', '_') || 'home'}.html`);
  try {
    if (route === '/') await fs.copyFile('.reference/home.html', filename);
    else download(origin + route, filename);
    const raw = await fs.readFile(filename, 'utf8');
    if (!raw.includes('class="site"')) continue;
    for (const match of raw.matchAll(/href="(\/(?:[^"?#]*))"/g)) {
      const link = match[1];
      if (!/\.[a-z0-9]+$/i.test(link) && !link.startsWith('/_') && !link.startsWith('/media/') && !seen.has(link)) queue.push(link);
    }
    const title = raw.match(/<title>([\s\S]*?)<\/title>/)?.[1] || 'Capezzone Architecture';
    const description = raw.match(/<meta name="description" content="([^"]*)"/)?.[1] || '';
    let css = [...raw.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n');
    for (const match of raw.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)) {
      const target = path.join(root, '.reference', path.basename(match[1]));
      download(origin + match[1], target);
      css += '\n' + await fs.readFile(target, 'utf8');
    }
    let html = raw.slice(raw.indexOf('<div class="site">'), raw.indexOf('<div id="teleports">'));
    html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
    // Preserve the visual poster without fetching embedded soundtracks.
    html = html.replace(/<video\b([^>]*)>[\s\S]*?<\/video>/gi, (_, attrs) => {
      const poster = attrs.match(/poster="([^"]+)"/);
      return poster ? `<img src="${poster[1]}" alt="Capezzone Architecture — architectural interiors" fetchpriority="high">` : '';
    });
    html = html.replace(/<source\b[^>]*>/gi, '');
    html = html.replace(/<img\b[^>]*>/gi, tag => {
      const variants = tag.match(/srcset="([^"]+)"/);
      if (variants) {
        const choices = variants[1].split(',').map(s => s.trim().split(/\s+/));
        const selected = choices.find(([, size]) => parseInt(size) >= 1536) || choices.at(-1);
        tag = tag.replace(/src="[^"]+"/, `src="${selected[0]}"`);
      }
      return tag.replace(/\s(?:srcset|sizes)="[^"]*"/g, '');
    });
    html = html.replace(/\s(?:data-src|data-src-mobile)="[^"]*"/g, '');
    html = html.replace(/\son[a-z]+="[^"]*"/gi, '');
    // The captured Nuxt wrapper closes twice; retain just the .site wrapper.
    html = html.trim().replace(/<\/div>\s*<\/div>$/, '</div>');
    for (const m of html.matchAll(/(?:src|poster)="(\/[^"?#]+)"/g)) assets.add(m[1]);
    for (const m of css.matchAll(/url\(["']?(\/[^)"']+)["']?\)/g)) assets.add(m[1]);
    records[route] = { title, description, html, css, lang: route.startsWith('/fr') ? 'fr' : 'en' };
    console.log(`Captured ${route}`);
  } catch (error) { console.error(`Failed ${route}: ${error.message}`); }
}
await fs.writeFile('content/pages.json', JSON.stringify(records));
let completed = 0;
const failed = [];
const items = [...assets].filter(s => !/\.(?:mp4|webm|mov|mp3|wav)$/i.test(s));
for (let start = 0; start < items.length; start += 8) {
  await Promise.all(items.slice(start, start + 8).map(async asset => {
    const target = path.join(root, 'public', asset);
    await fs.mkdir(path.dirname(target), { recursive: true });
    try { await fs.access(target); } catch {
      try { download(origin + asset, target); } catch { failed.push(asset); }
    }
    completed++;
  }));
  console.log(`Assets ${completed}/${items.length}`);
}
await fs.writeFile('.reference/capture-report.json', JSON.stringify({ routes: Object.keys(records), assets: items.length, failed }, null, 2));
console.log(`Complete: ${Object.keys(records).length} routes, ${items.length} assets, ${failed.length} failed`);
