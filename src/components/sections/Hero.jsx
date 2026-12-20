import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/motion'
import { images, services } from '../../data/content'
import Img from '../ui/Img'
import Button from '../ui/Button'

export default function Hero() {
  const root = useRef(null)

  // Cinematic intro: the image settles from a slow push-in while the
  // headline rises through its masks and the furniture fades in after.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        tl.fromTo('[data-hero-curtain]', { scaleY: 1 }, { scaleY: 0, duration: 1.3, ease: 'expo.inOut' })
          .from('[data-hero-image]', { scale: 1.22, duration: 2.6, ease: 'expo.out' }, 0.25)
          .from('[data-hero-line] > span', { yPercent: 110, duration: 1.4, stagger: 0.1 }, 0.75)
          .from('[data-hero-brand]', { yPercent: 40, autoAlpha: 0, duration: 1.8 }, 0.9)
          .from('[data-hero-fade]', { autoAlpha: 0, y: 18, duration: 1.1, stagger: 0.07 }, 1.15)
          // The navbar lives outside this scope, so pass the element itself.
          .from(document.querySelector('[data-hero-nav]'), { autoAlpha: 0, y: -12, duration: 1 }, 1.2)
          .from('[data-hero-rule]', { scaleX: 0, transformOrigin: 'left center', duration: 1.4 }, 1.1)

        // Gentle scroll-out: image drifts, copy lifts away.
        gsap.to('[data-hero-image]', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
        gsap.to('[data-hero-content]', {
          yPercent: -18,
          autoAlpha: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Photograph */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Img
          data-hero-image
          image={images.hero}
          alt="A dark sports car emerging from shadow in a studio, its headlights and bodywork picked out by overhead light"
          priority
          className="size-full scale-105 object-cover object-[60%_50%] will-change-transform"
        />
        {/* Readability: soft vignette, deeper at the base where the type sits */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_40%,transparent_0%,rgb(8_8_8/0.35)_60%,rgb(8_8_8/0.85)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/70 to-transparent" />
      </div>

      {/* Intro curtain (animated away on load) */}
      <div data-hero-curtain aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 origin-top bg-ink" style={{ transform: 'scaleY(0)' }} />

      <div data-hero-content className="shell relative flex flex-1 flex-col pb-[17vw] pt-[calc(var(--nav-h)+28px)] lg:pb-[13.5vw]">
        {/* Top meta row */}
        <div className="grid-12 items-start">
          <p data-hero-fade className="label col-span-4 text-white/70 md:col-span-6">
            Automotive protection <span className="text-pink">/</span> Bahrain
          </p>
          <ul data-hero-fade className="label col-span-6 col-start-7 hidden justify-end gap-6 text-white/55 xl:flex">
            {services.map((s) => (
              <li key={s.id}>
                <span className="text-white/90">{s.number}</span> {s.titleShort || s.title}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-6">
          <h1 id="hero-title" className="display text-[clamp(56px,min(11.5vw,17svh),184px)] font-medium">
            <span data-hero-line className="line-mask">
              <span>Protection.</span>{' '}
            </span>
            <span data-hero-line className="line-mask">
              <span>
                Perfected<span className="text-pink">.</span>
              </span>
            </span>
          </h1>

          <div data-hero-rule className="mt-8 h-px w-full bg-white/15 md:mt-10" aria-hidden="true" />

          <div className="grid-12 mt-6 gap-y-6 md:mt-8">
            <p data-hero-fade className="col-span-4 max-w-[34ch] text-[17px] leading-[1.45] text-white/80 md:col-span-5 md:text-[19px]">
              Ceramic coating, KAVACA paint protection film, detailing and window film — applied with care and precision
              for vehicle owners in Bahrain.
            </p>
            <div
              data-hero-fade
              className="col-span-4 flex flex-wrap items-center gap-3 md:col-span-6 md:col-start-7 md:justify-end"
            >
              <Button href="#contact" variant="pink">
                Book an Appointment
              </Button>
              <Button href="#services" variant="ghost" arrow={false}>
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Oversized brand treatment, cropped by the bottom edge */}
      <p
        data-hero-brand
        aria-hidden="true"
        className="outline-type pointer-events-none absolute -bottom-[0.2em] left-0 right-0 -z-[5] select-none whitespace-nowrap text-center text-[15.5vw] font-semibold uppercase leading-none tracking-[-0.06em]"
      >
        Ceramic Pro
      </p>
    </section>
  )
}
