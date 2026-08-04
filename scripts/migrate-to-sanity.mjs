/**
 * Migrate mockData → Sanity CMS
 *
 * Prerequisites:
 *  1. Create a write token: sanity.io/manage → project cow9sc92 → API → Add API token (Editor)
 *  2. Run with the token:
 *     set SANITY_WRITE_TOKEN=<your-token>   (PowerShell: $env:SANITY_WRITE_TOKEN='<token>')
 *     node scripts/migrate-to-sanity.mjs
 *
 * What it does:
 *  - Creates 13 product documents (one per mock product)
 *  - Creates 6 post documents (one per mock blog post)
 *  - Idempotent: skips documents whose slug already exists
 */

import { createClient } from '@sanity/client';

// Load .env.local manually (Node doesn't parse .env natively)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
try {
  const envPath = join(__dirname, '..', '.env.local');
  const lines = readFileSync(envPath, 'utf8').split('\n');
  for (const line of lines) {
    const match = line.trim().match(/^([A-Z_]+)=(.*)$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].trim();
  }
} catch { /* no .env.local — rely on process env */ }

const projectId = process.env.SANITY_PROJECT_ID || 'cow9sc92';
const dataset = process.env.SANITY_DATASET || 'production';
const apiVersion = '2024-01-01';
const token = process.env.SANITY_WRITE_TOKEN;

if (!token) {
  console.error('✗ Missing SANITY_WRITE_TOKEN. Create one at sanity.io/manage → API → Add API token.');
  process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

const { mockProducts, mockPosts } = await import('./mockData.mjs');

// ── helpers ──
async function slugExists(type, slug) {
  const count = await client.fetch(`count(*[_type == $type && slug.current == $slug])`, { type, slug });
  return count > 0;
}

async function createIfMissing(type, doc) {
  if (await slugExists(type, doc.slug)) {
    console.log(`  — skip ${type}/${doc.slug} (already exists)`);
    return;
  }
  const created = await client.create(doc);
  console.log(`  ✓ created ${type}/${created.slug.current}`);
}

// ── migrate products ──
console.log('\n=== Migrating products ===');
for (const p of mockProducts) {
  await createIfMissing('product', {
    _type: 'product',
    title: p.name,
    slug: { _type: 'slug', current: p.slug },
    price: p.price,
    compareAtPrice: p.compareAtPrice || undefined,
    category: p.category,
    subcategory: p.subcategory,
    series: p.series,
    nomix: p.nomix,
    description: p.description,
    features: p.features,
    tags: p.tags,
    lensOptions: p.lensOptions,
    frameMaterial: p.frameMaterial,
    frameShape: p.frameShape,
    collections: p.collections,
    // images migrate as remote URLs (no asset upload)
    images: p.images.map((img, i) => ({ _key: `img${i}`, _type: 'image', url: img.url })),
  });
}

// ── migrate posts ──
console.log('\n=== Migrating posts ===');
for (const post of mockPosts) {
  await createIfMissing('post', {
    _type: 'post',
    title: post.title,
    slug: { _type: 'slug', current: post.slug },
    excerpt: post.excerpt,
    body: [],
    category: post.category,
    author: post.author,
    publishedAt: post.publishedAt,
    tags: post.tags,
    coverImage: post.coverImage?.url ? { _type: 'image', url: post.coverImage.url } : undefined,
  });
}

console.log('\n✓ Migration complete.');
