/**
 * Sanity client — connects to Sanity CMS when env vars are set,
 * falls back to mock data for local dev.
 */

import { mockProducts, mockPosts } from './mockData';

const projectId = import.meta.env.SANITY_PROJECT_ID || '';
const dataset = import.meta.env.SANITY_DATASET || 'production';
const useMock = !projectId;

interface SanityClient {
  fetch: <T>(query: string, params?: Record<string, unknown>) => Promise<T>;
}

let client: SanityClient;

if (useMock) {
  // Mock client for development without Sanity credentials
  const mockResponses: Record<string, unknown> = {
    products: mockProducts,
    posts: mockPosts,
    page_about: {
      title: 'About Nomiwear',
      body: [
        {
          _type: 'block',
          children: [{ _type: 'span', text: 'Nomiwear exists at the intersection of optical engineering and modern design. We create eyewear that performs as beautifully as it looks.' }],
        },
      ],
    },
    collections: [
      { title: 'Digital Nomad Collection', description: 'Ultra-lightweight frames for the remote worker.', tag: 'blue-light', products: mockProducts.slice(0, 4) },
      { title: 'Pro Gamer Collection', description: 'Zero-lag clarity with enhanced contrast.', tag: 'gaming', products: mockProducts.slice(2, 6) },
    ],
  };

  client = {
    fetch: async <T>(query: string): Promise<T> => {
      const key = query.includes('product') ? 'products' : query.includes('post') ? 'posts' : query.includes('page') ? 'page_about' : query.includes('collection') ? 'collections' : 'products';
      return mockResponses[key] as T;
    },
  };
} else {
  // Real Sanity client — loaded dynamically
  const { createClient } = await import('@sanity/client');
  client = createClient({ projectId, dataset, apiVersion: '2024-07-01', useCdn: true });
}

export { client };

// Sanity image URL builder
export function imageUrl(source: { _ref?: string; url?: string; asset?: { _ref?: string } }, width = 800) {
  if (source?.url) return source.url;
  if (source?._ref) return `https://cdn.sanity.io/images/${projectId}/${dataset}/${source._ref.split('-').slice(-1)[0]}-${width}x${width}.jpg`;
  if (source?.asset?._ref) return `https://cdn.sanity.io/images/${projectId}/${dataset}/${source.asset._ref.split('-').slice(-1)[0]}-${width}x${width}.jpg`;
  return '/images/placeholder.jpg';
}
