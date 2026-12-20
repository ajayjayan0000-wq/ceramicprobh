// '/' normally, '/REPO/' when published under a GitHub Pages sub-folder
const BASE = import.meta.env.BASE_URL

/**
 * Responsive image from /public/images using the generated WebP widths
 * (the largest one is the full-size image, so the heavy source JPEGs are
 * never served). Width/height are set so the browser reserves space and
 * nothing shifts while loading.
 */
export default function Img({ image, alt = '', sizes = '100vw', priority = false, className = '', ...rest }) {
  // The single-file build (npm run build:single) embeds one copy of each
  // photo in the page as window.__CP_IMAGES; use it when present.
  const inline = typeof window !== 'undefined' ? window.__CP_IMAGES?.[image.name] : undefined
  const srcSet = inline ? undefined : image.sizes.map((w) => `${BASE}images/${image.name}-${w}.webp ${w}w`).join(', ')
  // Mid-size fallback for the rare browser without srcset support
  const fallback = inline || `${BASE}images/${image.name}-${image.sizes[Math.min(1, image.sizes.length - 1)]}.webp`

  return (
    <img
      src={fallback}
      srcSet={srcSet}
      sizes={inline ? undefined : sizes}
      width={image.w}
      height={image.h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
      {...rest}
    />
  )
}
