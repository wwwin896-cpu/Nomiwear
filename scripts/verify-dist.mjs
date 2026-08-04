// One-shot verification: serve dist, fetch key URLs, report status, exit.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'dist');
const types = { '.html': 'text/html', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.css': 'text/css', '.js': 'text/javascript' };

const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/') p = '/index.html';
    if (!p.includes('.')) p += '/index.html';
    const data = await readFile(join(root, p));
    res.writeHead(200, { 'Content-Type': types[extname(p)] || 'application/octet-stream' });
    res.end(data);
  } catch { res.writeHead(404); res.end('404'); }
});

const checks = [
  '/images/campaign/otr-road.jpg',
  '/images/campaign/otr-mountain.jpg',
  '/images/campaign/otr-city.jpg',
  '/images/campaign/otr-coast.jpg',
  '/images/campaign/otr-camping.jpg',
  '/images/campaign/otr-sunset.jpg',
  '/ai-glasses/nomi-ai-one/',
  '/ai-glasses/nomi-ai-sport/',
  '/products/nomi-velo-pro/',
  '/',
];

server.listen(0, async () => {
  const port = server.address().port;
  for (const c of checks) {
    const res = await fetch(`http://localhost:${port}${c}`);
    const body = await res.arrayBuffer();
    console.log(`${res.status} ${body.byteLength}B  ${c}`);
  }
  server.close();
});
