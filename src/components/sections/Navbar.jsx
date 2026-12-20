import { useEffect, useRef, useState } from 'react'
import { business, navLinks, services } from '../../data/content'
import { lockScroll } from '../../lib/scroll'
import Wordmark from '../ui/Wordmark'
import { ArrowIcon, CloseIcon } from '../ui/Icons'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menu: lock scrolling, close on Escape, keep focus inside, restore focus.
  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const panel = panelRef.current
    panel?.querySelector('a, button')?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab' && panel) {
        const items = [...panel.querySelectorAll('a, button')]
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    const toggle = toggleRef.current
    return () => {
      lockScroll(false)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      toggle?.focus({ preventScroll: true })
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      data-hero-nav
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? 'border-b border-white/10 bg-ink/92 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="shell flex h-[var(--nav-h)] items-center justify-between gap-6">
        <a href="#top" className="relative z-10 shrink-0 text-white" aria-label="Ceramic Pro Bahrain — back to top">
          <Wordmark />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="link-underline label py-1 text-[11.5px] text-white/75 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={business.phoneHref}
            className="label hidden text-white/75 transition-colors hover:text-white xl:block"
          >
            {business.phoneDisplay}
          </a>
          <a
            href="#contact"
            className="group hidden h-10 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-medium text-ink transition-colors duration-300 hover:bg-pink hover:text-white sm:inline-flex"
          >
            Get a Quote
            <ArrowIcon className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="relative z-10 flex h-10 items-center gap-3 rounded-full border border-white/20 pl-4 pr-3 text-white transition-colors hover:border-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="label text-[11px]">{open ? 'Close' : 'Menu'}</span>
            <span className="relative block h-3 w-4" aria-hidden="true">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0.5'}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-2.5'}`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
        className="fixed inset-0 top-[var(--nav-h)] h-[calc(100dvh-var(--nav-h))] overflow-y-auto bg-ink lg:hidden"
      >
        <div className="shell flex min-h-full flex-col justify-between pb-8 pt-6">
          <ul className="border-t border-white/10">
            {navLinks.map((link, i) => (
              <li key={link.href} className="border-b border-white/10">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-5 text-[clamp(32px,9vw,56px)] font-medium leading-none tracking-[-0.04em] transition-colors hover:text-pink"
                >
                  {link.label}
                  <span className="label text-mute">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-8">
            <div>
              <p className="label mb-3 text-mute">Services</p>
              <ul className="grid grid-cols-2 gap-y-2 text-[15px] text-white/80">
                {services.map((s) => (
                  <li key={s.id}>{s.titleShort || s.title}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-pink px-6 text-[15px] font-medium text-white"
              >
                Book Now <ArrowIcon className="size-3.5" />
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-[15px]"
              >
                Call {business.phoneDisplay}
              </a>
            </div>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="sr-only focus:not-sr-only">
            <CloseIcon className="size-4" /> Close menu
          </button>
        </div>
      </div>
    </header>
  )
}
