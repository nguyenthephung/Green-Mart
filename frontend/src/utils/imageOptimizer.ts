/**
 * Optimizes remote image URLs (especially Cloudinary CDN assets) on the fly:
 * - Converts heavy raw JPEGs/PNGs to modern WebP/AVIF (`f_auto`)
 * - Applies perceptual compression (`q_auto`)
 * - Caps pixel width (`c_limit,w_<width>`) so 2000px originals aren't downloaded for 260px cards
 */
export function optimizeImageUrl(url?: string | null, width = 420): string {
  if (!url || typeof url !== 'string') return '';

  // Local assets, data URIs, or blobs need no URL rewrite
  if (url.startsWith('/') || url.startsWith('data:') || url.startsWith('blob:')) {
    return url;
  }

  // Cloudinary dynamic CDN transformation
  if (url.includes('res.cloudinary.com') && url.includes('/image/upload/')) {
    // Avoid double-injecting if transformations are already present
    if (/\/image\/upload\/[^/]*(?:f_auto|q_auto|w_\d+)/.test(url)) {
      return url;
    }
    return url.replace(
      '/image/upload/',
      `/image/upload/f_auto,q_auto,c_limit,w_${width}/`
    );
  }

  // Unsplash optimization if used in seed/admin data
  if (url.includes('images.unsplash.com') && !url.includes('w=')) {
    const joiner = url.includes('?') ? '&' : '?';
    return `${url}${joiner}auto=format&fit=crop&w=${width}&q=75`;
  }

  return url;
}
