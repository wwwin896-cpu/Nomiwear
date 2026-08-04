// One-shot: copy descriptions from update-content.mjs into src/lib/mockData.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const script = readFileSync(join(root, 'scripts/update-content.mjs'), 'utf8');
const block = script.match(/const descriptions = \{([\s\S]*?)\n\};/)[1];
const re = /'([\w-]+)': `([\s\S]*?)`/g;
const map = {};
let x;
while ((x = re.exec(block))) map[x[1]] = x[2];

let md = readFileSync(join(root, 'src/lib/mockData.ts'), 'utf8');
let count = 0;
for (const [slug, desc] of Object.entries(map)) {
  // escape single quotes for the TS single-quoted string
  const safe = desc.replace(/'/g, "\\'");
  const pattern = new RegExp(`(slug: '${slug}',[\\s\\S]*?description: ')[^']*(',)`);
  if (pattern.test(md)) {
    md = md.replace(pattern, (m2, pre, post) => { count++; return pre + safe + post; });
  } else {
    console.log('NO MATCH for ' + slug);
  }
}
writeFileSync(join(root, 'src/lib/mockData.ts'), md);
console.log('replaced', count, 'descriptions');
