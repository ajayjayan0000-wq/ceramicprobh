import { services } from '../../data/content'
import { selectService } from '../../lib/scroll'
import Img from '../ui/Img'
import Eyebrow from '../ui/Eyebrow'
import Lines from '../ui/Lines'
import { ArrowIcon } from '../ui/Icons'

function ServiceCard({ service, className = '' }) {
  return (
    <article id={`service-${service.id}`} aria-labelledby={`${service.id}-title`} className={`group ${className}`}>
      <div data-mask className="img-zoom relative aspect-[4/5] overflow-hidden rounded-[18px] bg-charcoal">
        <Img
          image={service.image}
          alt={service.alt}
          sizes="(min-width: 768px) 45vw, 100vw"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/60 to-transparent" />
        <span className="label absolute left-4 top-4 text-white md:left-5 md:top-5">
          <span className="text-pink">{service.number}</span> / 04
        </span>
      </div>

      <div data-reveal className="mt-6 grid gap-4 border-t border-white/12 pt-6 md:mt-8">
        <p className="label text-mute">{service.short}</p>
        <h3 id={`${service.id}-title`} className="-mt-1 text-[30px] font-medium leading-[1.02] tracking-[-0.035em] md:text-[44px]">
          {service.title}
        </h3>
        <p className="max-w-[48ch] text-[16px] leading-[1.6] text-white/70 md:text-[17px]">{service.body}</p>
        <a
          href="#contact"
          onClick={() => selectService(service.title)}
          className="group/link mt-1 inline-flex w-fit items-center gap-2 text-[15px] font-medium text-white"
        >
          <span className="link-underline">Enquire about {service.titleShort || service.title}</span>
          <span className="grid size-7 place-items-center rounded-full bg-white/10 transition-colors duration-300 group-hover/link:bg-pink">
            <ArrowIcon className="size-3" />
          </span>
        </a>
      </div>
    </article>
  )
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-white/10 bg-ink py-28 md:py-44">
      <div className="shell">
        <div className="grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8">
            <Eyebrow index="03" data-reveal>
              Services
            </Eyebrow>
            <h2 id="services-title" data-lines className="display mt-10 text-[clamp(40px,6.6vw,108px)]">
              <Lines lines={['Four services.', 'One standard.']} />
            </h2>
          </div>
          <p data-reveal className="col-span-4 self-end text-[17px] leading-[1.55] text-white/70 md:col-span-6 lg:col-span-3 lg:col-start-10">
            From the paint to the glass to the cabin — choose a single service or combine them for complete protection.
          </p>
        </div>

        {/* Staggered two-column composition; DOM order stays 01 → 04 */}
        <div className="mt-16 grid gap-20 md:mt-28 md:grid-cols-12 md:gap-x-6 md:gap-y-0">
          <div className="grid gap-20 md:col-span-5 md:gap-36">
            <ServiceCard service={services[0]} />
            <ServiceCard service={services[1]} />
          </div>
          <div className="grid gap-20 md:col-span-6 md:col-start-7 md:gap-36 md:pt-56">
            <ServiceCard service={services[2]} />
            <ServiceCard service={services[3]} />
          </div>
        </div>
      </div>
    </section>
  )
}
