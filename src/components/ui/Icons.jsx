// Minimal line icons, drawn on a 16px grid with 1.5px strokes.
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
}

export function ArrowIcon(props) {
  return (
    <svg viewBox="0 0 16 16" {...base} {...props}>
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  )
}

export function ArrowRightIcon(props) {
  return (
    <svg viewBox="0 0 16 16" {...base} {...props}>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  )
}

export function ArrowLeftIcon(props) {
  return (
    <svg viewBox="0 0 16 16" {...base} {...props}>
      <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" />
    </svg>
  )
}

export function CloseIcon(props) {
  return (
    <svg viewBox="0 0 16 16" {...base} {...props}>
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
    </svg>
  )
}

export function PlusIcon(props) {
  return (
    <svg viewBox="0 0 16 16" {...base} {...props}>
      <path d="M8 3v10M3 8h10" />
    </svg>
  )
}

export function PhoneIcon(props) {
  return (
    <svg viewBox="0 0 16 16" {...base} {...props}>
      <path d="M5.2 2.5H3.4a.9.9 0 0 0-.9 1c.4 5.3 4.7 9.6 10 10a.9.9 0 0 0 1-.9v-1.8a.9.9 0 0 0-.7-.9l-2-.5a.9.9 0 0 0-.9.3l-.7.8A8 8 0 0 1 5.5 6.8l.8-.7a.9.9 0 0 0 .3-.9l-.5-2a.9.9 0 0 0-.9-.7Z" />
    </svg>
  )
}

export function MailIcon(props) {
  return (
    <svg viewBox="0 0 16 16" {...base} {...props}>
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
      <path d="m2.5 4.5 5.5 4 5.5-4" />
    </svg>
  )
}

export function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 16 16" {...base} {...props}>
      <path d="M2.5 13.5l.8-2.6A5.8 5.8 0 1 1 5.4 13l-2.9.5Z" />
      <path d="M6 5.6c0 2.3 2 4.4 4.4 4.4l.6-1-1.2-.6-.5.5c-.8-.3-1.4-.9-1.7-1.7l.5-.5L7.5 5.5l-1 .1Z" />
    </svg>
  )
}
