import { ArrowIcon } from './Icons'

const variants = {
  primary: 'bg-white text-ink hover:bg-pink hover:text-white',
  pink: 'bg-pink text-white hover:bg-white hover:text-ink',
  ghost: 'border border-white/25 text-white hover:border-white hover:bg-white hover:text-ink',
  dark: 'bg-ink text-white hover:bg-pink',
  'ghost-dark': 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white',
}

/** Pill-shaped call to action. Renders a link when given href. */
export default function Button({ href, variant = 'primary', arrow = true, className = '', children, ...rest }) {
  const classes = `group inline-flex h-12 items-center justify-center gap-3 rounded-full px-6 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300 ${variants[variant]} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowIcon className="size-3.5 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  )
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  )
}
