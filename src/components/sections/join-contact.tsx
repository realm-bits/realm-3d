import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { Em, Kicker, pillChip, titleClass } from '@/components/ui/section-heading'
import { labMetadata, researchPillars } from '@/data/realmData'
import { reveal } from '@/lib/use-reveal'
import { cn } from '@/lib/utils'

const pillarNames = researchPillars.map((p) => p.title)

const paths = [
  {
    role: 'Prospective PhD scholars',
    detail: `Applicants interested in ${pillarNames.slice(0, -1).join(', ')}, or ${pillarNames.at(-1)} — write with your CV and research interests.`,
  },
  {
    role: 'BITS Pilani students',
    detail: "Undergraduate and master's students looking for thesis, project, or research-assistant work.",
  },
  {
    role: 'Industry & academic partners',
    detail: 'Joint projects, sponsored research, and collaborations on applied AI problems.',
  },
]

type Fields = { name: string; email: string; affiliation: string; path: string; message: string }
type Errors = Partial<Record<'name' | 'email' | 'path', string>>

const EMPTY: Fields = { name: '', email: '', affiliation: '', path: '', message: '' }

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (!f.name.trim()) e.name = 'Please enter your name.'
  if (!f.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (!f.path) e.path = "Please choose who you're writing as."
  return e
}

const fieldClass =
  'w-full border-0 border-b border-input bg-transparent px-0 py-2.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent aria-invalid:border-destructive'

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string
  label: string
  error?: string
  optional?: boolean
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
        {label}
        {optional && <span className="normal-case tracking-normal"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * Contact form in the CONTOUR "request a demo" style. There is no backend: on submit it
 * opens the visitor's email app with a message to the lab already written.
 */
function ContactForm() {
  const uid = useId()
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({})
  const [sent, setSent] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    affiliation: `${uid}-affiliation`,
    path: `${uid}-path`,
    message: `${uid}-message`,
  }

  const set = (key: keyof Fields) => (value: string) => {
    const next = { ...fields, [key]: value }
    setFields(next)
    if (touched[key]) setErrors(validate(next))
  }
  const blur = (key: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors(validate(fields))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    setTouched({ name: true, email: true, path: true })
    const first = (['name', 'email', 'path'] as const).find((k) => found[k])
    if (first) {
      document.getElementById(ids[first])?.focus()
      return
    }
    const subject = `[${labMetadata.acronym}] ${fields.path} — ${fields.name.trim()}`
    const lines = [`Name: ${fields.name.trim()}`, `Email: ${fields.email.trim()}`]
    if (fields.affiliation.trim()) lines.push(`Affiliation: ${fields.affiliation.trim()}`)
    lines.push(`Writing as: ${fields.path}`)
    if (fields.message.trim()) lines.push('', fields.message.trim())
    const body = lines.join('\n')
    window.location.href = `mailto:${labMetadata.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const errorProps = (key: 'name' | 'email' | 'path') =>
    touched[key] && errors[key]
      ? { 'aria-invalid': true as const, 'aria-describedby': `${ids[key]}-error` }
      : { 'aria-invalid': false as const }

  if (sent) {
    return (
      <div role="status" className="flex flex-col gap-4 py-6">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent">Message ready</p>
        <p className="text-2xl font-medium leading-tight tracking-tight">Your email app should now be open.</p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The message is written and addressed — just press send. If nothing opened, write to{' '}
          <a href={`mailto:${labMetadata.contactEmail}`} className="break-all text-foreground underline underline-offset-4">
            {labMetadata.contactEmail}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setFields(EMPTY)
            setErrors({})
            setTouched({})
            setSent(false)
          }}
          className="self-start text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Start a new message
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field id={ids.name} label="Full name" error={touched.name ? errors.name : undefined}>
          <input
            id={ids.name}
            name="name"
            autoComplete="name"
            className={fieldClass}
            value={fields.name}
            onChange={(e) => set('name')(e.target.value)}
            onBlur={blur('name')}
            {...errorProps('name')}
          />
        </Field>
        <Field id={ids.email} label="Email" error={touched.email ? errors.email : undefined}>
          <input
            id={ids.email}
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            value={fields.email}
            onChange={(e) => set('email')(e.target.value)}
            onBlur={blur('email')}
            {...errorProps('email')}
          />
        </Field>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field id={ids.path} label="Writing as" error={touched.path ? errors.path : undefined}>
          <select
            id={ids.path}
            name="path"
            className={cn(fieldClass, 'cursor-pointer [&>option]:bg-popover', !fields.path && 'text-muted-foreground')}
            value={fields.path}
            onChange={(e) => set('path')(e.target.value)}
            onBlur={blur('path')}
            {...errorProps('path')}
          >
            <option value="">Select one</option>
            {paths.map((p) => (
              <option key={p.role} value={p.role}>
                {p.role}
              </option>
            ))}
          </select>
        </Field>
        <Field id={ids.affiliation} label="Affiliation" optional>
          <input
            id={ids.affiliation}
            name="affiliation"
            autoComplete="organization"
            className={fieldClass}
            value={fields.affiliation}
            onChange={(e) => set('affiliation')(e.target.value)}
          />
        </Field>
      </div>
      <Field id={ids.message} label="Message" optional>
        <textarea
          id={ids.message}
          name="message"
          rows={3}
          className={cn(fieldClass, 'resize-y')}
          value={fields.message}
          onChange={(e) => set('message')(e.target.value)}
        />
      </Field>
      <button
        type="submit"
        className="group inline-flex h-12 items-center justify-between gap-3 rounded-full bg-accent pr-1.5 pl-6 text-sm font-semibold text-accent-foreground outline-none transition-[background-color,transform] duration-200 hover:bg-accent/90 focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-px"
      >
        Write to the lab
        <span className={cn(pillChip, 'bg-accent-foreground text-accent')}>
          <ArrowRight className="size-4" aria-hidden="true" />
        </span>
      </button>
      <p className="font-mono text-[0.65rem] leading-relaxed tracking-[0.06em] text-muted-foreground">
        Nothing is sent from this page — it opens your own email app with the message ready.
      </p>
    </form>
  )
}

/** 06 / Join the lab + contact. */
export function JoinContact() {
  const mailto = `mailto:${labMetadata.contactEmail}`

  return (
    <section id="join" className="relative isolate py-24 md:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[color-mix(in_oklab,var(--background)_72%,transparent)] lg:bg-[linear-gradient(90deg,color-mix(in_oklab,var(--background)_88%,transparent)_0%,color-mix(in_oklab,var(--background)_72%,transparent)_45%,color-mix(in_oklab,var(--background)_40%,transparent)_100%)]"
      />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-5" {...reveal()}>
            <Kicker index="06">Join the lab</Kicker>
            <h2 className={titleClass}>
              Work with <Em className="text-accent">{labMetadata.acronym}.</Em>
            </h2>
            <p className="max-w-md leading-relaxed text-foreground/75 text-pretty">
              We welcome motivated students and collaborators who want to build AI systems that reason
              carefully, are grounded in real data, and hold up in production.
            </p>
          </div>

          <ol className="flex flex-col border-t">
            {paths.map((p, i) => (
              <li key={p.role} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b py-5" {...reveal(i + 1)}>
                <span className="pt-0.5 font-mono text-xs text-accent" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-medium">{p.role}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{p.detail}</span>
                </span>
              </li>
            ))}
          </ol>

          <dl className="flex flex-col gap-4 text-sm" {...reveal(4)}>
            <div className="flex items-start gap-3">
              <dt className="sr-only">Email</dt>
              <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <dd>
                <a href={mailto} className="break-all hover:underline hover:underline-offset-4">
                  {labMetadata.contactEmail}
                </a>
              </dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="sr-only">Address</dt>
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <dd className="flex flex-col text-muted-foreground">
                <span className="text-foreground">{labMetadata.department}</span>
                <span>{labMetadata.institution}</span>
                <span>{labMetadata.location}</span>
                <a
                  href={labMetadata.institutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-1 inline-flex items-center gap-1 self-start text-accent hover:underline hover:underline-offset-4"
                >
                  {labMetadata.institution}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <section
          id="contact"
          aria-label="Contact the lab"
          className="glass flex scroll-mt-28 flex-col gap-6 self-start rounded-3xl p-6 md:p-8"
          {...reveal(2)}
        >
          <div className="flex flex-col gap-1">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">Contact</p>
            <p className="text-2xl font-medium tracking-tight">Write to {labMetadata.acronym}</p>
          </div>
          <ContactForm />
        </section>
      </div>
    </section>
  )
}
