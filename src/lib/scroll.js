// Small shared handle on the Lenis instance so any component can
// scroll to anchors or pause scrolling (menus, lightbox) without
// prop drilling. Everything falls back to native behaviour when
// Lenis is not running (reduced motion, or the library failed).

let lenis = null

export function setLenis(instance) {
  lenis = instance
}

export function getLenis() {
  return lenis
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function scrollToHash(hash) {
  const target = hash === '#top' ? document.body : document.querySelector(hash)
  if (!target) return false
  if (lenis) {
    // force: the mobile menu may still have scrolling paused at this moment
    lenis.scrollTo(hash === '#top' ? 0 : target, { duration: 1.4, force: true })
  } else {
    if (hash === '#top') window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    else target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  history.replaceState(null, '', hash === '#top' ? window.location.pathname : hash)
  return true
}

export function lockScroll(locked) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

// Lets service cards pre-select the service in the enquiry form.
export const SELECT_SERVICE_EVENT = 'cp:select-service'

export function selectService(title) {
  window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: title }))
}
