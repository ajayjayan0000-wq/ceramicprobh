import { aboutPillars, images, services } from '../../data/content'
import Img from '../ui/Img'
import Eyebrow from '../ui/Eyebrow'
import Lines from '../ui/Lines'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-ink py-28 md:py-44">
      <div className="shell">
        <div className="grid-12 gap-y-14">
          <div className="col-span-4 md:col-span-5">
            <div data-mask className="img-zoom relative aspect-[4/5] overflow-hidden rounded-[20px] bg-charcoal">
              <Img
                image={images.about}
                alt="Quilted leather seats and steering wheel inside a clean luxury car cabin"
                sizes="(min-width: 768px) 40vw, 100vw"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <p className="label mt-3 text-mute">Interior care, finished properly</p>
          </div>

          <div className="col-span-4 flex flex-col md:col-span-6 md:col-start-7">
            <Eyebrow index="06" data-reveal>
              About
            </Eyebrow>
            <h2 id="about-title" data-lines className="display mt-10 text-[clamp(38px,5vw,84px)]">
              <Lines lines={['Vehicle protection,', 'done with care.']} />
            </h2>
            <div data-reveal className="mt-10 grid gap-5 text-[17px] leading-[1.6] text-white/75 md:text-[19px]">
              <p>
                Ceramic Pro Bahrain is a destination for premium vehicle protection and detailing in Bahrain. We offer{' '}
                {services.map((s, i) => (
                  <span key={s.id}>
                    <span className="text-white">{s.title}</span>
                    {i < services.length - 2 ? ', ' : i === services.length - 2 ? ' and ' : ''}
                  </span>
                ))}{' '}
                — for everyday cars as much as for premium and luxury vehicles.
              </p>
              <p>
                Our focus is simple: the right protection for each surface, careful preparation, professional application,
                and honest advice before and after the work.
              </p>
            </div>

            <ul data-reveal-stagger className="mt-14 grid gap-0 md:mt-auto md:pt-16">
              {aboutPillars.map((p, i) => (
                <li key={p.title} className="grid grid-cols-[48px_1fr] gap-x-4 border-t border-white/12 py-6 md:grid-cols-[80px_1fr]">
                  <span className="label pt-1.5 text-pink">0{i + 1}</span>
                  <div>
                    <h3 className="text-[22px] font-medium tracking-[-0.03em] md:text-[26px]">{p.title}</h3>
                    <p className="mt-2 max-w-[48ch] text-[15px] leading-[1.6] text-white/60 md:text-[16px]">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Neutral brand statement in place of testimonials */}
        <blockquote data-reveal className="mt-24 border-t border-white/12 pt-12 md:mt-40 md:pt-16">
          <p className="display max-w-[22ch] text-[clamp(30px,4.4vw,72px)] font-normal leading-[1.02] text-white">
            The best protection is the kind you notice every time you look at your car
            <span className="text-pink">.</span>
          </p>
          <footer className="label mt-8 text-mute">Ceramic Pro Bahrain</footer>
        </blockquote>
      </div>
    </section>
  )
}
