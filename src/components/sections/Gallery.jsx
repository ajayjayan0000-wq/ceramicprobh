import { useCallback, useEffect, useRef, useState } from 'react'
import { gallery } from '../../data/content'
import { lockScroll } from '../../lib/scroll'
import Img from '../ui/Img'
import Eyebrow from '../ui/Eyebrow'
import Lines from '../ui/Lines'
import Button from '../ui/Button'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, PlusIcon } from '../ui/Icons'

// Editorial layout: column spans + vertical offsets per tile (desktop).
const layout = [
  'md:col-span-4',
  'md:col-span-7 md:col-start-6 md:mt-40',
  'md:col-span-4 md:col-start-2 md:mt-10',
  'md:col-span-6 md:col-start-7 md:mt-48',
  'md:col-span-4',
  'md:col-span-7 md:col-start-6 md:mt-32',
]

function Lightbox({ index, onClose, onStep }) {
  const ref = useRef(null)
  const item = gallery[index]

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    lockScroll(true)
    return () => {
      if (dialog.open) dialog.close()
      lockScroll(false)
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onStep])

  return (
    <dialog
      ref={ref}
      aria-label="Gallery image viewer"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-transparent p-0 text-white"
    >
      <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="shell flex h-[var(--nav-h)] shrink-0 items-center justify-between">
          <p className="label text-mute" aria-live="polite">
            <span className="text-white">{String(index + 1).padStart(2, '0')}</span> / {String(gallery.length).padStart(2, '0')}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 items-center gap-2 rounded-full border border-white/20 px-4 text-[13px] transition-colors hover:border-white"
            autoFocus
          >
            <CloseIcon className="size-3.5" /> Close
          </button>
        </div>

        <figure className="relative flex min-h-0 flex-1 items-center justify-center px-[var(--gutter)]">
          <Img
            key={index}
            image={item.image}
            alt={item.alt}
            sizes="100vw"
            loading="eager"
            className="max-h-full w-auto max-w-full rounded-[14px] object-contain"
          />
          <figcaption className="sr-only">{item.alt}</figcaption>
        </figure>

        <div className="shell flex h-24 shrink-0 items-center justify-between">
          <button
            type="button"
            onClick={() => onStep(-1)}
            className="grid size-12 place-items-center rounded-full border border-white/20 transition-colors hover:border-white hover:bg-white hover:text-ink"
            aria-label="Previous image"
          >
            <ArrowLeftIcon className="size-4" />
          </button>
          <p className="label hidden max-w-[50ch] text-center text-mute sm:block">{item.alt}</p>
          <button
            type="button"
            onClick={() => onStep(1)}
            className="grid size-12 place-items-center rounded-full border border-white/20 transition-colors hover:border-white hover:bg-white hover:text-ink"
            aria-label="Next image"
          >
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default function Gallery() {
  const [active, setActive] = useState(null)
  const triggers = useRef([])
  const lastOpened = useRef(null)

  const open = (i) => {
    lastOpened.current = i
    setActive(i)
  }
  const close = useCallback(() => setActive(null), [])

  // Return focus to the thumbnail that opened the viewer.
  useEffect(() => {
    if (active === null && lastOpened.current !== null) {
      triggers.current[lastOpened.current]?.focus({ preventScroll: true })
      lastOpened.current = null
    }
  }, [active])

  const step = useCallback((dir) => {
    setActive((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length))
  }, [])

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-ink pb-28 pt-28 md:pb-44 md:pt-44">
      <div className="shell">
        <div className="grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-9">
            <Eyebrow index="04" data-reveal>
              Gallery
            </Eyebrow>
            <h2 id="gallery-title" data-lines className="display mt-10 text-[clamp(40px,6.6vw,108px)]">
              <Lines lines={['The finish speaks', 'for itself.']} />
            </h2>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-x-3 gap-y-3 md:mt-28 md:grid-cols-12 md:gap-x-6 md:gap-y-20">
          {gallery.map((item, i) => (
            <li
              key={item.image.name}
              className={`col-span-2 ${layout[i]}`}
            >
              <button
                ref={(el) => (triggers.current[i] = el)}
                type="button"
                onClick={() => open(i)}
                className="group img-zoom relative block w-full cursor-zoom-in overflow-hidden rounded-[16px] bg-charcoal text-left"
                aria-label={`Open image ${i + 1} of ${gallery.length}: ${item.alt}`}
              >
                <span data-mask className="block overflow-hidden rounded-[16px]">
                  <Img
                    image={item.image}
                    alt=""
                    sizes={item.shape === 'landscape' ? '(min-width: 768px) 58vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
                    className={`w-full object-cover ${item.shape === 'landscape' ? 'aspect-[3/2]' : 'aspect-[3/4]'}`}
                  />
                </span>
                <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-ink/55 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <PlusIcon className="size-3.5" />
                </span>
              </button>
              <p className="label mt-3 hidden text-mute md:block">
                <span className="text-white">{String(i + 1).padStart(2, '0')}</span> — {item.alt}
              </p>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-8 md:mt-32 md:flex-row md:items-center">
          <p className="max-w-[36ch] text-[20px] leading-[1.35] tracking-[-0.02em] md:text-[26px]">
            Have a vehicle in mind? Tell us about it and we&rsquo;ll recommend the right protection.
          </p>
          <Button href="#contact" variant="primary">
            Enquire about your vehicle
          </Button>
        </div>
      </div>

      {active !== null && <Lightbox index={active} onClose={close} onStep={step} />}
    </section>
  )
}
