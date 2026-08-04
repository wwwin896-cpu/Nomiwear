/**
 * Sanity CMS Client
 * Reads from Sanity when credentials are set, falls back to mockData.
 */

import { mockProducts, mockPosts } from './mockData';
import type { Product, BlogPost } from './mockData';

const projectId = import.meta.env.SANITY_PROJECT_ID || '';
const dataset = import.meta.env.SANITY_DATASET || 'production';
const apiVersion = import.meta.env.SANITY_API_VERSION || '2024-01-01';
const useMock = !projectId;

let cachedRealClient: any = null;

async function getRealClient() {
  if (cachedRealClient) return cachedRealClient;
  const { createClient } = await import('@sanity/client');
  cachedRealClient = createClient({ projectId, dataset, apiVersion, useCdn: true });
  return cachedRealClient;
}

// ── Mock Sanity client (used when SANITY_PROJECT_ID is not set) ──

function detectQueryType(query: string): 'product' | 'post' | 'page' | 'unknown' {
  if (query.includes('_type == "product"')) return 'product';
  if (query.includes('_type == "post"')) return 'post';
  if (query.includes('_type == "page"')) return 'page';
  return 'unknown';
}

function mockFetch<T>(query: string, _params?: Record<string, unknown>): Promise<T> {
  const type = detectQueryType(query);

  if (type === 'product') {
    // Extract slug from params if present
    const slug = _params?.slug as string | undefined;
    if (slug) {
      const found = mockProducts.find(p => p.slug === slug) || null;
      return Promise.resolve(found as T);
    }
    return Promise.resolve(mockProducts as T);
  }

  if (type === 'post') {
    const slug = _params?.slug as string | undefined;
    if (slug) {
      const found = mockPosts.find(p => p.slug === slug) || null;
      return Promise.resolve(found as T);
    }
    // Sort by publishedAt desc (mock already sorted)
    return Promise.resolve(mockPosts as T);
  }

  if (type === 'page') {
    return Promise.resolve({ title: 'About Nomiwear', body: [] } as T);
  }

  return Promise.resolve([] as T);
}

// ── Unified client: real Sanity when configured, mock otherwise ──
// Pages import { client } and call client.fetch() — this supports both paths.

export const client = {
  async fetch<T = any>(query: string, params?: Record<string, unknown>): Promise<T> {
    if (!useMock) {
      const realClient = await getRealClient();
      return realClient.fetch<T>(query, params);
    }
    return mockFetch<T>(query, params);
  },
};

// ── Product queries (for programmatic use) ──

const PRODUCT_PROJECTION = `{
  _id, "name": title, "slug": slug.current, price, compareAtPrice,
  category, subcategory, series, nomix,
  "images": images[]{ _type, "url": coalesce(asset->url, url), "alt": alt },
  description, features, tags, lensOptions, frameMaterial, frameShape, collections
}`;

export async function fetchProducts(): Promise<Product[]> {
  return client.fetch<Product[]>(`*[_type == "product"] | order(_createdAt desc) ${PRODUCT_PROJECTION}`);
}

export async function fetchProduct(slug: string): Promise<Product | null> {
  return client.fetch<Product | null>(`*[_type == "product" && slug.current == $slug][0] ${PRODUCT_PROJECTION}`, { slug });
}

// ── Blog queries ──

const POST_PROJECTION = `{
  _id, title, "slug": slug.current, excerpt, body,
  category, author, publishedAt,
  "coverImage": coverImage{ _type, "url": coalesce(asset->url, url) },
  tags
}`;

export async function fetchPosts(): Promise<BlogPost[]> {
  return client.fetch<BlogPost[]>(`*[_type == "post"] | order(publishedAt desc) ${POST_PROJECTION}`);
}

export async function fetchPost(slug: string): Promise<BlogPost | null> {
  return client.fetch<BlogPost | null>(`*[_type == "post" && slug.current == $slug][0] ${POST_PROJECTION}`, { slug });
}

// ── Page queries ──

export async function fetchPage(slug: string): Promise<{ title: string; body: any[] } | null> {
  return client.fetch<{ title: string; body: any[] } | null>(`*[_type == "page" && slug.current == $slug][0] { title, body }`, { slug });
}

// ── Sanity image URL builder ──

export function imageUrl(source: { asset?: { _ref?: string }; url?: string; _ref?: string }, width = 800): string {
  if (typeof source !== 'object' || !source) return '/images/logo-icon.jpg';
  if (source?.url) return source.url;
  const ref = source?.asset?._ref || source?._ref;
  if (!ref) return '/images/logo-icon.jpg';
  const [id, dimensions, format] = ref.split('-');
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${dimensions}.${format}?w=${width}&fit=max`;
}
