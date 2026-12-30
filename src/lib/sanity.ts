import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

const rawSanityClient = createClient({
  projectId: 'g6rnivvz',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: import.meta.env.PROD,
});

// Separate CDN client (longer DNS TTL: 300s vs 7s on api.sanity.io) used as fallback on transient DNS/network errors
const cdnFallbackClient = createClient({
  projectId: 'g6rnivvz',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
});

// Capture original bound fetch BEFORE wrapping to prevent recursion
const originalFetch = rawSanityClient.fetch.bind(rawSanityClient);
const originalCdnFetch = cdnFallbackClient.fetch.bind(cdnFallbackClient);

interface CacheEntry {
  data: unknown;
  timestamp: number;
}

const queryCache = new Map<string, CacheEntry>();
const DEV_CACHE_TTL_MS = 30_000;

async function fetchWithRetry<R = any>(
  query: string,
  params?: Record<string, any>,
  options?: Record<string, any>
): Promise<R> {
  const cacheKey = `${query}|${JSON.stringify(params ?? {})}`;
  const cached = queryCache.get(cacheKey);

  // In dev, serve recent cache hits to avoid hammering Sanity's 7s-TTL DNS on every navigation
  if (import.meta.env.DEV && cached && Date.now() - cached.timestamp < DEV_CACHE_TTL_MS) {
    return cached.data as R;
  }

  let lastError: unknown;

  // Attempt primary client twice
  for (let i = 0; i < 2; i++) {
    try {
      const result = await originalFetch<R>(query, params, options as any);
      queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
      return result;
    } catch (err) {
      lastError = err;
      if (i === 0) {
        await new Promise((r) => setTimeout(r, 200));
      }
    }
  }

  // Fallback to CDN host (apicdn.sanity.io, 300s DNS TTL)
  try {
    const result = await originalCdnFetch<R>(query, params, options as any);
    queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
    return result;
  } catch (err) {
    lastError = err;
  }

  // Final fallback: serve last known good cached response instead of crashing the page
  if (cached) {
    console.warn('[sanity] Network/DNS failed; serving stale cached result.');
    return cached.data as R;
  }

  throw lastError;
}

export const sanityClient = Object.assign(rawSanityClient, {
  fetch: fetchWithRetry,
}) as typeof rawSanityClient;

const builder = createImageUrlBuilder(rawSanityClient);

// Helper to build image URLs from Sanity image references
export function urlFor(source: any) {
  if (!source) return '';
  // If it's already a plain URL string, return it
  if (typeof source === 'string') return source;
  // Otherwise build a URL from the Sanity image reference
  return builder.image(source).auto('format').url();
}

// Deterministic numeric ID from slug/id so Wishlist & Cart match across all pages
export function getStableProductId(key: string): number {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = ((hash << 5) - hash + key.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) || 1;
}
