/**
 * Text-based wordmark. No official logo file was supplied, so this is a
 * restrained typographic treatment — replace with the official Ceramic Pro
 * mark (SVG) when available.
 */
export default function Wordmark({ className = '', showLocation = true }) {
  return (
    <span className={`inline-flex items-baseline gap-2.5 ${className}`}>
      <span className="text-[19px] font-semibold uppercase leading-none tracking-[-0.04em]">
        Ceramic<span className="ml-[0.2em] font-light">Pro</span>
      </span>
      {showLocation && (
        <span className="label flex items-center gap-1.5 text-[10px] leading-none text-mute">
          <span className="block size-1 rounded-full bg-pink" aria-hidden="true" />
          Bahrain
        </span>
      )}
    </span>
  )
}
