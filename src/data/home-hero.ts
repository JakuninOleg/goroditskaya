// Both the preload and picture use the same source to avoid downloading two images.
const base = '/images/hybrid/hero-executive-v6';
export const mobileHomeHero = [
  { media: '(max-width:460px)', width: 1280, height: 480 },
  { media: '(460px < width <= 640px)', width: 1600, height: 600 },
].map(({ media, width, height }) => ({
  media, width, height, avif: `${base}-${width}.avif`, webp: `${base}-${width}.webp`,
}));
