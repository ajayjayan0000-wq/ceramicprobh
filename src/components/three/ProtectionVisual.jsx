import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import PanelFallback from './PanelFallback'

// The 3D stack (three, fiber, drei) is only downloaded when needed.
const PaintPanelScene = lazy(() => import('./PaintPanelScene'))

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function canRender3D() {
  if (typeof window === 'undefined') return false
  const wide = window.matchMedia('(min-width: 768px) and (pointer: fine)').matches
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const cores = navigator.hardwareConcurrency || 4
  const saveData = navigator.connection?.saveData
  if (!wide || calm || cores < 4 || saveData) return false
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function ProtectionVisual() {
  const wrap = useRef(null)
  const [use3D] = useState(canRender3D)
  const [mounted, setMounted] = useState(false) // 3D chunk requested
  const [onScreen, setOnScreen] = useState(false) // render loop running
  const [protectedOn, setProtectedOn] = useState(false)
  const autoplayed = useRef(false)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    // Load early (well before it scrolls in), render only while visible.
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMounted(true)
          near.disconnect()
        }
      },
      { rootMargin: '600px 0px' },
    )
    const vis = new IntersectionObserver(
      ([e]) => {
        setOnScreen(e.isIntersecting)
        // First time it's properly in view, demonstrate the application.
        if (e.isIntersecting && e.intersectionRatio > 0.35 && !autoplayed.current) {
          autoplayed.current = true
          setTimeout(() => setProtectedOn(true), 500)
        }
      },
      { threshold: [0, 0.35] },
    )
    near.observe(el)
    vis.observe(el)
    return () => {
      near.disconnect()
      vis.disconnect()
    }
  }, [])

  const fallback = <PanelFallback protectedOn={protectedOn} />

  return (
    <div ref={wrap} className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] sm:aspect-[4/3] border border-white/10 bg-charcoal">
      {/* Studio floor glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_60%,rgb(255_255_255/0.06),transparent_70%)]"
      />

      <div className="absolute inset-0">
        {use3D && mounted ? (
          <SceneBoundary fallback={fallback}>
            <Suspense fallback={fallback}>
              <PaintPanelScene protectedOn={protectedOn} active={onScreen} />
            </Suspense>
          </SceneBoundary>
        ) : (
          fallback
        )}
      </div>

      {/* Technical furniture */}
      <div className="label pointer-events-none absolute inset-x-0 top-0 flex justify-between p-4 text-white/50 md:p-5">
        <span>Fig. 01 — Paint panel</span>
        <span aria-live="polite">
          Layer:{' '}
          <span className={protectedOn ? 'text-pink' : 'text-white/80'}>{protectedOn ? 'Protected' : 'Exposed'}</span>
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 md:p-5">
        <p className="label max-w-[30ch] text-white/45">
          Illustrative only. A clear layer over the original finish.
        </p>
        <button
          type="button"
          aria-pressed={protectedOn}
          onClick={() => setProtectedOn((v) => !v)}
          className="inline-flex h-10 items-center gap-3 rounded-full border border-white/20 bg-ink/60 pl-2 pr-4 text-[13px] text-white backdrop-blur transition-colors hover:border-white"
        >
          <span
            aria-hidden="true"
            className={`relative h-6 w-10 shrink-0 rounded-full transition-colors duration-300 ${protectedOn ? 'bg-pink' : 'bg-white/15'}`}
          >
            <span
              className={`absolute left-0 top-1 size-4 rounded-full bg-white transition-transform duration-300 ${protectedOn ? 'translate-x-5' : 'translate-x-1'}`}
            />
          </span>
          Protection layer
        </button>
      </div>
    </div>
  )
}
