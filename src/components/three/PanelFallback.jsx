/**
 * Static SVG version of the paint-panel visual for mobile, low-powered
 * devices, reduced motion or when WebGL is unavailable. Mirrors the 3D
 * composition: dark curved panel, studio reflections, clear layer.
 */
export default function PanelFallback({ protectedOn }) {
  return (
    <svg viewBox="0 0 800 600" className="size-full" role="img" aria-label="Illustration of a curved paint panel with a clear protective layer applied across its surface">
      <defs>
        <linearGradient id="pf-paint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1d20" />
          <stop offset="0.42" stopColor="#0d0d0f" />
          <stop offset="0.46" stopColor="#2a2a2e" />
          <stop offset="0.5" stopColor="#0b0b0d" />
          <stop offset="1" stopColor="#151517" />
        </linearGradient>
        <linearGradient id="pf-strip" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pf-film" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.03" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.1" />
        </linearGradient>
        <clipPath id="pf-shape">
          <path d="M90 170 C 260 120, 540 120, 710 170 L 735 440 C 560 480, 240 480, 65 440 Z" />
        </clipPath>
        <clipPath id="pf-cover">
          <rect
            x="0"
            y="0"
            height="600"
            width="800"
            style={{
              transform: `scaleX(${protectedOn ? 1 : 0})`,
              transformOrigin: '0 0',
              transition: 'transform 1.6s cubic-bezier(0.16,1,0.3,1)',
            }}
          />
        </clipPath>
        <pattern id="pf-grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M18 0H0V18" fill="none" stroke="#fff" strokeOpacity="0.05" />
        </pattern>
      </defs>

      <g clipPath="url(#pf-shape)">
        <rect width="800" height="600" fill="url(#pf-paint)" />
        <rect width="800" height="600" fill="url(#pf-grid)" />
        <path d="M60 205 C 260 160, 540 160, 740 205" stroke="url(#pf-strip)" strokeWidth="6" fill="none" />
        <path d="M60 262 C 260 228, 540 228, 740 262" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.2" fill="none" />
        <path d="M60 330 C 260 310, 540 310, 740 330" stroke="url(#pf-strip)" strokeWidth="2" strokeOpacity="0.4" fill="none" />
        <g clipPath="url(#pf-cover)">
          <rect width="800" height="600" fill="url(#pf-film)" />
          <path d="M60 225 C 260 180, 540 180, 740 225" stroke="#fff" strokeOpacity="0.35" strokeWidth="14" fill="none" />
        </g>
      </g>
      <path
        d="M90 170 C 260 120, 540 120, 710 170 L 735 440 C 560 480, 240 480, 65 440 Z"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.14"
      />
      <line
        x1="60"
        x2="60"
        y1="120"
        y2="480"
        stroke="#ED2D8A"
        strokeWidth="2"
        style={{
          transform: `translateX(${protectedOn ? 680 : 0}px)`,
          opacity: protectedOn ? 0 : 1,
          transition: 'transform 1.6s cubic-bezier(0.16,1,0.3,1), opacity 0.6s ease 1.2s',
        }}
      />
    </svg>
  )
}
