import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { labMetadata, researchPillars } from '@/data/realmData'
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

export function JoinContact() {
  const mailto = `mailto:${labMetadata.contactEmail}`

  return (
    <section id="join" className="relative overflow-hidden bg-hero py-24 text-hero-foreground md:py-32">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-hero-muted">Join Us</p>
          <h2 className="font-serif text-4xl font-light leading-tight tracking-tight text-balance md:text-5xl">
            Work with <span className="italic text-accent">{labMetadata.acronym}</span>
          </h2>
          <p className="max-w-md leading-relaxed text-hero-muted text-pretty">
            We welcome motivated students and collaborators who want to build AI systems that reason
            carefully, are grounded in real data, and hold up in production.
          </p>
          <ul className="flex flex-col divide-y divide-hero-line border-y border-hero-line">
            {paths.map((p) => (
              <li key={p.role}>
                <a
                  href={mailto}
                  className="group flex items-start justify-between gap-4 py-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex flex-col gap-1">
                    <span className="font-medium">{p.role}</span>
                    <span className="text-sm leading-relaxed text-hero-muted">{p.detail}</span>
                  </span>
                  <ArrowUpRight
                    className="mt-1 size-4 shrink-0 text-hero-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <section
          id="contact"
          aria-label="Contact"
          className="flex scroll-mt-24 flex-col gap-6 self-start rounded-2xl border border-hero-line bg-hero-foreground/5 p-6 md:p-8"
        >
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-hero-muted">Contact</p>
          <div className="flex flex-col gap-1">
            <p className="font-serif text-2xl leading-tight">{labMetadata.acronym}</p>
            <p className="text-sm text-hero-muted">{labMetadata.name.replace(/^.*\((.*)\)$/, '$1')}</p>
          </div>
          <dl className="flex flex-col gap-4 text-sm">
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
              <dd className="flex flex-col text-hero-muted">
                <span className="text-hero-foreground">{labMetadata.department}</span>
                <span>{labMetadata.institution}</span>
                <span>{labMetadata.location}</span>
              </dd>
            </div>
          </dl>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={mailto}
              className={cn(
                buttonVariants({ size: 'lg' }),
                'h-11 bg-accent px-5 text-sm font-semibold text-accent-foreground hover:bg-accent/90',
              )}
            >
              <Mail data-icon="inline-start" aria-hidden="true" />
              Email the lab
            </a>
            <a
              href={labMetadata.institutionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'h-11 border-hero-line bg-transparent px-5 text-sm text-hero-foreground hover:bg-hero-foreground/5 hover:text-hero-foreground',
              )}
            >
              {labMetadata.institution}
              <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </section>
  )
}
