import { images, protectionMatrix } from '../../data/content'
import Img from '../ui/Img'
import Eyebrow from '../ui/Eyebrow'
import Lines from '../ui/Lines'
import ProtectionVisual from '../three/ProtectionVisual'

export default function Protection() {
  const { columns, rows } = protectionMatrix

  return (
    <section id="protection" aria-labelledby="protection-title" className="bg-ink py-28 md:py-44">
      <div className="shell">
        <div className="grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-7">
            <Eyebrow index="02" data-reveal>
              Why Ceramic Pro
            </Eyebrow>
            <h2 id="protection-title" data-lines className="display mt-10 text-[clamp(40px,6.6vw,108px)]">
              <Lines lines={['Different surfaces.', 'Different protection.']} />
            </h2>
          </div>
          <p
            data-reveal
            className="col-span-4 self-end text-[17px] leading-[1.55] text-white/70 md:col-span-8 md:text-[19px] lg:col-span-4 lg:col-start-9"
          >
            Paintwork, glass and cabins face different things — sun, heat, sand, road debris and daily use. Each of our
            services is designed for a specific surface, and the right combination depends on your vehicle and how you
            drive it.
          </p>
        </div>

        <div className="grid-12 mt-16 gap-y-6 md:mt-24">
          <div data-reveal className="col-span-4 md:col-span-8">
            <ProtectionVisual />
          </div>
          <figure className="col-span-4 flex flex-col md:col-span-4">
            <div data-mask className="img-zoom relative flex-1 overflow-hidden rounded-[20px] max-md:aspect-[4/5]">
              <Img
                image={images.technology}
                alt="Water droplets beading on the curved bonnet of a grey car"
                sizes="(min-width: 768px) 33vw, 100vw"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <figcaption className="label mt-3 flex justify-between text-mute">
              <span>Hydrophobic behaviour</span>
              <span className="text-white/40">Fig. 02</span>
            </figcaption>
          </figure>
        </div>

        {/* What each service is designed to address */}
        <div className="mt-20 md:mt-32">
          <div className="grid-12 mb-8 items-end gap-y-4">
            <h3 data-reveal className="col-span-4 text-[26px] font-medium tracking-[-0.03em] md:col-span-6 md:text-[34px]">
              What each service is designed for
            </h3>
            <p data-reveal className="label col-span-4 text-mute md:col-span-5 md:col-start-8 md:text-right">
              A general guide — we confirm the right approach at consultation.
            </p>
          </div>

          {/* Phones and tablets: stacked list instead of a cramped, sideways-scrolling table */}
          <ul data-reveal className="border-t border-white/15 md:grid md:grid-cols-2 md:gap-x-10 lg:hidden">
            {rows.map((row) => (
              <li key={row.concern} className="border-b border-white/10 py-5">
                <p className="text-[17px] text-white">{row.concern}</p>
                <p className="mt-2.5 flex flex-wrap gap-2">
                  <span className="sr-only">Designed for by: </span>
                  {row.marks.map((m, i) =>
                    m ? (
                      <span
                        key={i}
                        className="label inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-white/85"
                      >
                        <span className="block size-1.5 rounded-full bg-pink" aria-hidden="true" />
                        {columns[i]}
                      </span>
                    ) : null,
                  )}
                </p>
              </li>
            ))}
          </ul>

          <div data-reveal className="hidden lg:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Which Ceramic Pro Bahrain service is designed to address each common vehicle concern
              </caption>
              <thead>
                <tr className="border-b border-white/15">
                  <th scope="col" className="label w-[34%] pb-4 font-normal text-mute">
                    Concern
                  </th>
                  {columns.map((c, i) => (
                    <th key={c} scope="col" className="label pb-4 pr-4 font-normal text-white/80">
                      <span className="text-pink">0{i + 1}</span> {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.concern} className="group border-b border-white/10 transition-colors hover:bg-white/[0.03]">
                    <th scope="row" className="py-5 pr-4 text-[16px] font-normal text-white md:text-[18px]">
                      {row.concern}
                    </th>
                    {row.marks.map((m, i) => (
                      <td key={i} className="py-5">
                        {m ? (
                          <span className="flex items-center gap-2">
                            <span className="block size-2.5 rounded-full bg-pink" aria-hidden="true" />
                            <span className="sr-only">Designed for this</span>
                          </span>
                        ) : (
                          <span className="flex items-center">
                            <span className="block h-px w-4 bg-white/20" aria-hidden="true" />
                            <span className="sr-only">Not the main focus</span>
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
