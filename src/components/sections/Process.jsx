import { images, processSteps } from '../../data/content'
import Img from '../ui/Img'
import Eyebrow from '../ui/Eyebrow'
import Lines from '../ui/Lines'

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-paper text-ink">
      <div className="shell py-28 md:py-44">
        <div className="grid-12 gap-y-14">
          {/* Sticky intro column */}
          <div className="col-span-4 md:col-span-5">
            <div className="md:sticky md:top-[calc(var(--nav-h)+40px)]">
              <Eyebrow index="05" tone="dark" data-reveal>
                Process
              </Eyebrow>
              <h2 id="process-title" data-lines className="display mt-10 text-[clamp(40px,5.6vw,92px)]">
                <Lines lines={['Precision at', 'every stage.']} />
              </h2>
              <p data-reveal className="mt-8 max-w-[38ch] text-[17px] leading-[1.55] text-ink/70">
                Every vehicle is different, and each service has its own procedure. This is the general shape of how we
                work — the detail is adapted to the vehicle and the service you choose.
              </p>
            </div>
          </div>

          <ol className="col-span-4 md:col-span-6 md:col-start-7">
            {processSteps.map((step) => (
              <li
                key={step.number}
                data-reveal
                className="group grid grid-cols-[64px_1fr] gap-x-4 border-t hairline-dark py-8 last:border-b md:grid-cols-[120px_1fr] md:py-10"
              >
                <span className="label pt-2 text-ink/45 transition-colors group-hover:text-pink">{step.number}</span>
                <div>
                  <h3 className="text-[30px] font-medium leading-none tracking-[-0.04em] md:text-[44px]">{step.title}</h3>
                  <p className="mt-4 max-w-[44ch] text-[16px] leading-[1.6] text-ink/65 md:text-[17px]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="relative h-[56svh] min-h-[340px] overflow-hidden bg-ink md:h-[78svh]">
        <div data-parallax="6" className="absolute inset-x-0 -top-[8%] h-[116%]">
          <Img
            image={images.process}
            alt="Gloved hands machine-polishing the bonnet of a dark blue car"
            sizes="100vw"
            className="size-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <p className="label shell absolute bottom-6 left-0 text-white/75">
          Preparation <span className="text-pink">/</span> Machine polishing
        </p>
      </div>
    </section>
  )
}
