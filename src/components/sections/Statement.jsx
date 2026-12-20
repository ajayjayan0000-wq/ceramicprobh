import { images } from '../../data/content'
import Img from '../ui/Img'
import Eyebrow from '../ui/Eyebrow'

// Decorative: the headline carries the meaning, so alt is empty.
function Pill({ image }) {
  return (
    <span className="relative mx-[0.12em] inline-block h-[0.78em] w-[1.7em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline">
      <Img image={image} alt="" sizes="240px" className="absolute inset-0 size-full object-cover" />
    </span>
  )
}

export default function Statement() {
  return (
    <section aria-labelledby="statement-title" className="bg-paper text-ink">
      <div className="shell pb-24 pt-28 md:pb-36 md:pt-44">
        <Eyebrow index="01" tone="dark" data-reveal>
          Our approach
        </Eyebrow>

        <h2
          id="statement-title"
          data-reveal
          className="display mt-10 max-w-[15ch] text-[clamp(40px,7.4vw,120px)] md:mt-14"
        >
          Preserve the finish.
          <Pill image={images.statement1} /> Protect the investment.
          <Pill image={images.statement2} /> Keep it looking its best
          <span className="text-pink">.</span>
        </h2>

        <div className="grid-12 mt-16 gap-y-8 md:mt-24">
          <div data-reveal className="label col-span-4 text-ink/55 md:col-span-3">
            Precision <span className="text-pink">·</span> Protection <span className="text-pink">·</span> Application
          </div>
          <p data-reveal className="col-span-4 text-[19px] leading-[1.5] text-ink/80 md:col-span-6 md:col-start-6 md:text-[22px]">
            Paint, glass and interiors age with sun, sand, heat and daily use. We help slow that down with the right
            protection for each surface — carefully prepared, professionally applied and explained clearly at
            handover.
          </p>
        </div>
      </div>

      {/* Wide cinematic banner */}
      <div className="relative h-[72svh] min-h-[420px] overflow-hidden bg-ink md:h-[92svh]">
        <div data-parallax="7" className="absolute inset-x-0 -top-[8%] h-[116%]">
          <Img
            image={images.banner}
            alt="Rear of a grey sports car on wet cobblestones, its light bar glowing"
            sizes="100vw"
            className="size-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/30" />
        <div className="shell absolute inset-x-0 bottom-0 pb-10 md:pb-14">
          <p data-lines className="display max-w-[14ch] text-[clamp(36px,6vw,96px)] text-white">
            <span className="line-mask">
              <span>Every detail.</span>{' '}
            </span>
            <span className="line-mask">
              <span>Every surface.</span>{' '}
            </span>
            <span className="line-mask">
              <span>
                Protected<span className="text-pink">.</span>
              </span>
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
