/** Small mono label with an index number and a short pink rule. */
export default function Eyebrow({ index, children, tone = 'light', className = '', ...rest }) {
  const muted = tone === 'light' ? 'text-mute' : 'text-ink/55'
  return (
    <p className={`label flex items-center gap-3 ${muted} ${className}`} {...rest}>
      {index && <span className={tone === 'light' ? 'text-white' : 'text-ink'}>({index})</span>}
      <span className="block h-px w-6 bg-pink" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
