/**
 * Splits a headline into masked lines for the reveal animation.
 * Pass an array of strings / nodes — one entry per visual line.
 */
export default function Lines({ lines }) {
  return lines.map((line, i) => (
    // The trailing space keeps words apart in the accessible name.
    <span key={i} className="line-mask">
      <span>{line}</span>{' '}
    </span>
  ))
}
