// Local-only Box / Packed image overrides for previewing on localhost before uploading to Sanity.
// Maps Sanity product slug -> array of local image paths served from /public/.
export const localMainImages: Record<string, string> = {};

export const localBoxImages: Record<string, string[]> = {
  'aflatoon-desi-ghee-dryfruits': ['/images/boxes/aflatoon-desi-ghee-dryfruits.jpg'],
  'pista-karachi-halwa': ['/images/boxes/pista-karachi-halwa.jpg'],
};
