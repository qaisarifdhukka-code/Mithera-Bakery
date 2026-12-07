import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const sanityClient = createClient({
  projectId: 'g6rnivvz',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: import.meta.env.PROD,
});

const builder = imageUrlBuilder(sanityClient);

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
