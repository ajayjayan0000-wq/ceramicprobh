import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import { setLenis, scrollToHash } from './scroll'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }

const MOTION_OK = '(prefers-reduced-motion: no-preference)'

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger
 * and Lenis always agree on the scroll position. Skipped entirely
 * for users who prefer reduced motion.
 */
export function useSmoothScroll() {
  useEffect(() => {
    let lenis = null
    let tick = null
    const mq = window.matchMedia(MOTION_OK)

    if (mq.matches) {
      try {
        lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: false })
        lenis.on('scroll', ScrollTrigger.update)
        tick = (time) => lenis.raf(time * 1000)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)
        setLenis(lenis)
      } catch {
        lenis = null
      }
    }

    // One delegated handler for every in-page anchor on the site.
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const hash = a.getAttribute('href')
      if (hash.length < 2) return
      if (scrollToHash(hash)) {
        e.preventDefault()
        // Move focus to the section for keyboard and screen-reader users.
        const target = hash === '#top' ? null : document.querySelector(hash)
        if (target) {
          if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
          target.focus({ preventScroll: true })
        }
      }
    }
    document.addEventListener('click', onClick)

    // Honour a hash in the URL on first load.
    if (window.location.hash.length > 1) {
      const hash = window.location.hash
      requestAnimationFrame(() => {
        const el = document.querySelector(hash)
        if (!el) return
        if (lenis) lenis.scrollTo(el, { immediate: true })
        else el.scrollIntoView()
      })
    }

    // Re-measure once fonts and images settle so triggers stay accurate.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('load', refresh)
      if (tick) gsap.ticker.remove(tick)
      lenis?.destroy()
      setLenis(null)
    }
  }, [])
}

/**
 * Site-wide scroll choreography, declared with data attributes:
 *  data-reveal          fade + rise when entering the viewport
 *  data-reveal-stagger  children reveal in sequence
 *  data-lines           headline whose .line-mask > span children slide up
 *  data-mask            image container revealed with a clip-path wipe
 *  data-parallax="n"    subtle vertical drift (n = yPercent range)
 * Content is fully visible by default; states are only set by GSAP,
 * so the page still works if animation fails to initialise.
 */
export function useScrollChoreography(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray('[data-lines]').forEach((el) => {
          const lines = el.querySelectorAll('.line-mask > span')
          gsap.from(lines, {
            yPercent: 110,
            duration: 1.2,
            ease: 'expo.out',
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          })
        })

        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            autoAlpha: 0,
            y: 32,
            duration: 1.1,
            ease: 'expo.out',
            delay: parseFloat(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          })
        })

        gsap.utils.toArray('[data-reveal-stagger]').forEach((el) => {
          gsap.from(el.children, {
            autoAlpha: 0,
            y: 28,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.09,
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          })
        })

        gsap.utils.toArray('[data-mask]').forEach((el) => {
          const img = el.querySelector('img')
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
          tl.fromTo(
            el,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath' },
          )
          if (img) tl.from(img, { scale: 1.25, duration: 1.8, ease: 'expo.out' }, 0.1)
        })

        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          const amount = parseFloat(el.dataset.parallax || 8)
          gsap.fromTo(
            el,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      })
      return () => mm.revert()
    },
    { scope },
  )
}
