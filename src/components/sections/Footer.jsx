import { business, navLinks, services } from '../../data/content'
import Wordmark from '../ui/Wordmark'
import { ArrowIcon } from '../ui/Icons'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-white/10 bg-ink">
      <div className="shell pb-8 pt-20 md:pt-28">
        <div className="grid-12 gap-y-14">
          <div className="col-span-4 md:col-span-12 lg:col-span-4">
            <Wordmark />
            <p className="mt-6 max-w-[30ch] text-[16px] leading-[1.55] text-white/60">
              Ceramic coating, KAVACA paint protection film, detailing and window film in Bahrain.
            </p>
            <a
              href="#contact"
              className="tap group mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-white"
            >
              <span className="link-underline">Book an appointment</span>
              <ArrowIcon className="size-3 text-pink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <nav aria-label="Footer" className="col-span-2 md:col-span-3 lg:col-span-2 lg:col-start-6">
            <p className="label mb-5 text-mute">Explore</p>
            <ul className="grid gap-4 text-[15px]">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="tap link-underline text-white/80 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <p className="label mb-5 text-mute">Services</p>
            <ul className="grid gap-4 text-[15px]">
              {services.map((s) => (
                <li key={s.id}>
                  <a href={`#service-${s.id}`} className="tap link-underline text-white/80 transition-colors hover:text-white">
                    {s.titleShort || s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-4 md:col-span-5 lg:col-span-3">
            <p className="label mb-5 text-mute">Contact</p>
            <ul className="grid gap-4 text-[15px]">
              <li>
                <a href={business.phoneHref} className="tap link-underline text-white/80 hover:text-white">
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={business.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap link-underline text-white/80 hover:text-white"
                >
                  WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className="tap link-underline break-all text-white/80 hover:text-white">
                  {business.email}
                </a>
              </li>
              <li className="text-white/50">{business.country}</li>
            </ul>
          </div>
        </div>

        {/* Oversized sign-off */}
        <p
          aria-hidden="true"
          className="mt-20 select-none whitespace-nowrap text-[16vw] font-semibold uppercase leading-[0.78] tracking-[-0.065em] text-white/[0.06] md:mt-28"
        >
          Ceramic Pro
        </p>

        <div className="label mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}
          </p>
          <p className="flex items-center gap-2">
            <span className="block size-1.5 rounded-full bg-pink" aria-hidden="true" />
            Automotive protection / Bahrain
          </p>
          <a href="#top" className="tap link-underline w-fit text-white/70 hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
