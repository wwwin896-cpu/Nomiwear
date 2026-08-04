// Generates public/sitemap.xml from the dist/ build output.
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const dist = join(root, 'dist');
const base = 'https://nomiwear.com';

function walk(dir, prefix = '') {
  const urls = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) urls.push(...walk(full, `${prefix}/${entry.name}`));
    else if (entry.name === 'index.html') urls.push(prefix || '/');
  }
  return urls;
}

const urls = walk(dist);
const today = new Date().toISOString().split('T')[0];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${base}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;

const { writeFileSync } = await import('node:fs');
writeFileSync(join(root, 'public', 'sitemap.xml'), xml);
console.log(`sitemap.xml generated with ${urls.length} URLs`);
