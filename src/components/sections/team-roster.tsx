import { Award, BookOpen, ChevronDown, Mail } from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Em, Kicker, titleClass } from '@/components/ui/section-heading'
import { people, type Person } from '@/data/realmData'
import { GROUP_LABELS, GROUP_ORDER, principalInvestigator } from '@/lib/realm'
import { reveal } from '@/lib/use-reveal'

function photoOf(person: Person): string | null {
  return person.isPlaceholderPhoto ? null : person.photoPath
}

/** Photos sit in grayscale and take colour on hover or keyboard focus. */
const photoTone = '[&_img]:grayscale [&_img]:transition-[filter] [&_img]:duration-300 group-hover:[&_img]:grayscale-0 group-focus-within:[&_img]:grayscale-0'

function PiCard({ pi }: { pi: Person }) {
  return (
    <article className="glass group grid grid-cols-1 gap-8 rounded-3xl p-6 md:grid-cols-[auto_1fr] md:p-8" {...reveal()}>
      <div className="flex flex-col items-start gap-4">
        <Avatar name={pi.name} src={photoOf(pi)} className={`size-28 text-3xl md:size-36 ${photoTone}`} />
        <div className="flex flex-wrap gap-2">
          {pi.links?.email && (
            <Button
              variant="outline"
              size="sm"
              className="rounded-full"
              nativeButton={false}
              render={<a href={`mailto:${pi.links.email}`} aria-label={`Email ${pi.name}`} />}
            >
              <Mail data-icon="inline-start" />
              Email
            </Button>
          )}
          {pi.links?.googleScholar && (
            <Button
              variant="outline"
              size="sm"
              className="rounded-full"
              nativeButton={false}
              render={
                <a
                  href={pi.links.googleScholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Google Scholar profile of ${pi.name}`}
                />
              }
            >
              <BookOpen data-icon="inline-start" />
              Scholar
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent">{GROUP_LABELS.PI}</p>
          <h3 className="text-3xl font-medium leading-tight tracking-tight">{pi.name}</h3>
          <p className="text-sm text-muted-foreground">{pi.role}</p>
        </div>
        {pi.bio && <p className="max-w-prose leading-relaxed text-foreground/85 text-pretty">{pi.bio}</p>}
        {pi.interests && pi.interests.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Research interests">
            {pi.interests.map((interest) => (
              <li key={interest} className="rounded-full border px-3 py-1 text-xs text-foreground/85">
                {interest}
              </li>
            ))}
          </ul>
        )}

        <details className="group/details rounded-2xl border bg-background/40">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/60 [&::-webkit-details-marker]:hidden">
            Experience, awards &amp; service
            <ChevronDown className="size-4 transition-transform group-open/details:rotate-180" aria-hidden="true" />
          </summary>
          <div className="grid grid-cols-1 gap-6 border-t px-4 py-5 md:grid-cols-2">
            {pi.experience && pi.experience.length > 0 && (
              <div className="flex flex-col gap-3">
                <h4 className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">Experience</h4>
                <ol className="flex flex-col gap-3 border-l pl-4">
                  {pi.experience.map((e) => (
                    <li key={`${e.period}-${e.organization}`} className="flex flex-col text-sm">
                      <span className="font-mono text-xs text-muted-foreground">{e.period}</span>
                      <span>
                        {e.role}, {e.organization}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <div className="flex flex-col gap-6">
              {pi.awards && pi.awards.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h4 className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">Awards</h4>
                  <ul className="flex flex-col gap-2">
                    {pi.awards.map((a) => (
                      <li key={a} className="flex gap-2 text-sm leading-snug">
                        <Award className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {pi.administration && pi.administration.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h4 className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">Service</h4>
                  <ul className="flex flex-col gap-1.5">
                    {pi.administration.map((a) => (
                      <li key={a} className="text-sm leading-snug text-muted-foreground">
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </details>
      </div>
    </article>
  )
}

function MemberCard({ person, step }: { person: Person; step: number }) {
  const papers = person.publicationIds.length
  return (
    <li
      className="glass group flex items-center gap-4 rounded-2xl p-4 transition-[border-color] duration-200 hover:border-foreground/25"
      {...reveal(step)}
    >
      <Avatar name={person.name} src={photoOf(person)} className={`size-16 text-lg ${photoTone}`} />
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="text-lg font-medium leading-tight tracking-tight">{person.name}</p>
        <p className="text-sm text-muted-foreground">{person.role}</p>
        {papers > 0 && (
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
            {papers} {papers === 1 ? 'paper' : 'papers'}
          </p>
        )}
      </div>
    </li>
  )
}

/** 04 / People. */
export function TeamRoster() {
  const groups = GROUP_ORDER.filter((g) => g !== 'PI' && people[g].length > 0)

  return (
    <section id="people" className="reading-band relative border-t py-24 md:py-36">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6">
        <div className="flex max-w-2xl flex-col gap-5" {...reveal()}>
          <Kicker index="04">People</Kicker>
          <h2 className={titleClass}>
            The team behind <Em>REALM.</Em>
          </h2>
        </div>

        {principalInvestigator && <PiCard pi={principalInvestigator} />}

        {groups.map((group) => (
          <div key={group} className="flex flex-col gap-5">
            <h3 className="flex items-baseline gap-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground">
              {GROUP_LABELS[group]}
              <span className="text-foreground/80">{String(people[group].length).padStart(2, '0')}</span>
            </h3>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3" role="list">
              {people[group].map((person, i) => (
                <MemberCard key={person.id} person={person} step={i} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
