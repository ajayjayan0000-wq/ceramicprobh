import { useEffect, useId, useRef, useState } from 'react'
import { business, images, services } from '../../data/content'
import { SELECT_SERVICE_EVENT, getLenis } from '../../lib/scroll'
import Img from '../ui/Img'
import Eyebrow from '../ui/Eyebrow'
import Lines from '../ui/Lines'
import { ArrowIcon, MailIcon, PhoneIcon, WhatsAppIcon } from '../ui/Icons'

const SERVICE_OPTIONS = [...services.map((s) => s.title), 'Not sure yet — need advice']
const CHEVRON = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="white" stroke-width="1.5"><path d="M4 6l4 4 4-4"/></svg>',
)}")`
const empty = { name: '', phone: '', service: '', vehicle: '', message: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  const digits = values.phone.replace(/[^\d]/g, '')
  if (digits.length < 8 || digits.length > 15) errors.phone = 'Please enter a valid phone or WhatsApp number.'
  if (!values.service) errors.service = 'Please choose a service.'
  if (values.vehicle.trim().length < 2) errors.vehicle = 'Please tell us the make and model.'
  return errors
}

function buildMessage(v) {
  return [
    'Hello Ceramic Pro Bahrain, I would like to enquire about a service.',
    '',
    `Name: ${v.name.trim()}`,
    `Phone / WhatsApp: ${v.phone.trim()}`,
    `Service: ${v.service}`,
    `Vehicle: ${v.vehicle.trim()}`,
    v.message.trim() ? `Message: ${v.message.trim()}` : null,
  ]
    .filter((l) => l !== null)
    .join('\n')
}

function Field({ id, label, error, required, children }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="label flex justify-between text-white/60">
        <span>
          {label}
          {required && <span className="text-pink"> *</span>}
        </span>
        {!required && <span className="text-white/35">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-[13px] text-pink">
          {error}
        </p>
      )}
    </div>
  )
}

const inputBase =
  'h-12 w-full rounded-none border-0 border-b bg-transparent px-0 text-[17px] text-white placeholder:text-white/30 transition-colors focus:border-white focus:outline-none focus-visible:outline-none'

export default function Contact() {
  const uid = useId()
  const formRef = useRef(null)
  const cardRef = useRef(null)
  const statusRef = useRef(null)
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | opened
  const [waLink, setWaLink] = useState('')

  // Service cards can pre-select the service.
  useEffect(() => {
    const onSelect = (e) => {
      if (SERVICE_OPTIONS.includes(e.detail)) {
        setValues((v) => ({ ...v, service: e.detail }))
        setErrors((er) => ({ ...er, service: undefined }))
      }
    }
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect)
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect)
  }, [])

  // After handing off to WhatsApp the card gets shorter, which can leave the
  // confirmation above the fold on phones: bring it into view and focus it.
  useEffect(() => {
    if (status !== 'opened' || !cardRef.current) return
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(cardRef.current, { offset: -96, duration: 0.8, force: true })
    else cardRef.current.scrollIntoView({ block: 'start' })
    statusRef.current?.focus({ preventScroll: true })
  }, [status])

  const set = (key) => (e) => {
    const value = e.target.value
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstKey = Object.keys(found)[0]
    if (firstKey) {
      formRef.current?.querySelector(`[name="${firstKey}"]`)?.focus()
      return
    }
    const link = `${business.whatsappHref}?text=${encodeURIComponent(buildMessage(values))}`
    setWaLink(link)
    // With noopener the browser returns null even on success, so the
    // confirmation always offers a manual link in case a popup was blocked.
    window.open(link, '_blank', 'noopener,noreferrer')
    setStatus('opened')
  }

  const fieldProps = (key) => ({
    id: `${uid}-${key}`,
    name: key,
    value: values[key],
    onChange: set(key),
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${uid}-${key}-error` : undefined,
    className: `${inputBase} ${errors[key] ? 'border-pink' : 'border-white/25'}`,
  })

  const contactActions = [
    { label: 'Call', value: business.phoneDisplay, href: business.phoneHref, Icon: PhoneIcon },
    { label: 'WhatsApp', value: business.phoneDisplay, href: business.whatsappHref, Icon: WhatsAppIcon, external: true },
    { label: 'Email', value: business.email, href: `mailto:${business.email}`, Icon: MailIcon },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-ink">
      {/* Closing photograph */}
      <div className="absolute inset-0 -z-10">
        <div data-parallax="5" className="absolute inset-x-0 -top-[6%] h-[112%]">
          <Img
            image={images.contact}
            alt=""
            sizes="100vw"
            className="size-full object-cover object-[50%_30%] opacity-90"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/75 to-ink" />
      </div>

      <div className="shell pb-20 pt-32 md:pb-28 md:pt-52">
        <Eyebrow index="07" data-reveal>
          Contact &amp; booking
        </Eyebrow>
        <h2 id="contact-title" data-lines className="display mt-10 max-w-[16ch] text-[clamp(42px,7.2vw,124px)]">
          <Lines
            lines={[
              'Give your vehicle',
              'the protection',
              <>
                it deserves<span className="text-pink">.</span>
              </>,
            ]}
          />
        </h2>

        <div className="grid-12 mt-16 gap-y-16 md:mt-24">
          {/* Direct contact */}
          <div className="col-span-4 md:col-span-9 lg:col-span-5">
            <p data-reveal className="max-w-[40ch] text-[17px] leading-[1.55] text-white/75 md:text-[19px]">
              Tell us about your vehicle and what you&rsquo;d like to achieve. We&rsquo;ll recommend the right service
              and arrange a quote or appointment.
            </p>
            <ul data-reveal-stagger className="mt-10 border-t border-white/12">
              {contactActions.map(({ label, value, href, Icon, external }) => (
                <li key={label} className="border-b border-white/12">
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span className="flex items-center gap-4">
                      <span className="grid size-10 place-items-center rounded-full border border-white/20 transition-colors duration-300 group-hover:border-pink group-hover:bg-pink">
                        <Icon className="size-4" />
                      </span>
                      <span>
                        <span className="label block text-mute">{label}</span>
                        <span className="mt-1 block text-[17px] tracking-[-0.01em] md:text-[19px]">{value}</span>
                      </span>
                    </span>
                    <ArrowIcon className="size-3.5 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Enquiry form → WhatsApp */}
          <div data-reveal className="col-span-4 md:col-span-12 lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
            <div
              ref={cardRef}
              className="scroll-mt-24 rounded-[20px] border border-white/12 bg-charcoal/80 p-6 backdrop-blur-sm md:p-10"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[24px] font-medium tracking-[-0.03em] md:text-[30px]">Request a quote</h3>
                <span className="label text-mute">Via WhatsApp</span>
              </div>

              {status === 'idle' ? (
                <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-8 grid gap-7">
                  <div className="grid gap-7 sm:grid-cols-2">
                    <Field id={`${uid}-name`} label="Name" error={errors.name} required>
                      <input type="text" autoComplete="name" {...fieldProps('name')} />
                    </Field>
                    <Field id={`${uid}-phone`} label="Phone / WhatsApp" error={errors.phone} required>
                      <input type="tel" autoComplete="tel" inputMode="tel" placeholder="+973" {...fieldProps('phone')} />
                    </Field>
                  </div>
                  <div className="grid gap-7 sm:grid-cols-2">
                    <Field id={`${uid}-service`} label="Service" error={errors.service} required>
                      <select
                        {...fieldProps('service')}
                        style={{ backgroundImage: CHEVRON }}
                        className={`${fieldProps('service').className} cursor-pointer appearance-none bg-[length:14px] bg-[right_center] bg-no-repeat pr-6 ${values.service ? '' : 'text-white/40'}`}
                      >
                        <option value="" disabled className="bg-charcoal">
                          Choose a service
                        </option>
                        {SERVICE_OPTIONS.map((o) => (
                          <option key={o} value={o} className="bg-charcoal text-white">
                            {o}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field id={`${uid}-vehicle`} label="Vehicle make & model" error={errors.vehicle} required>
                      <input type="text" placeholder="e.g. Porsche 911" {...fieldProps('vehicle')} />
                    </Field>
                  </div>
                  <Field id={`${uid}-message`} label="Message">
                    <textarea
                      rows={3}
                      placeholder="Anything we should know?"
                      {...fieldProps('message')}
                      className={`${fieldProps('message').className} h-auto resize-none py-3`}
                    />
                  </Field>

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-[34ch] text-[13px] leading-[1.5] text-white/50">
                      Submitting opens WhatsApp with your details filled in, ready for you to send.
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-pink px-6 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-white hover:text-ink"
                    >
                      Request a Quote
                      <ArrowIcon className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </form>
              ) : (
                <div role="status" className="mt-8 grid gap-6">
                  <span className="grid size-12 place-items-center rounded-full bg-pink">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <div>
                    <p ref={statusRef} tabIndex={-1} className="text-[22px] font-medium tracking-[-0.02em] focus:outline-none">
                      Your message is ready in WhatsApp.
                    </p>
                    <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.6] text-white/70">
                      Press send in WhatsApp to deliver your enquiry to Ceramic Pro Bahrain. If WhatsApp didn&rsquo;t open,
                      use the button below or call us on {business.phoneDisplay}.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-ink transition-colors hover:bg-pink hover:text-white"
                    >
                      Open WhatsApp <ArrowIcon className="size-3.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle')
                        setValues(empty)
                        // The button unmounts; put focus back at the start of the form
                        setTimeout(() => formRef.current?.querySelector('[name="name"]')?.focus(), 0)
                      }}
                      className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-[15px] transition-colors hover:border-white"
                    >
                      Start a new enquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
