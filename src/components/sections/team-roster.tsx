import { Award, BookOpen, ChevronDown, Mail } from 'lucide-react'
import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { people, type Person } from '@/data/realmData'
import { GROUP_LABELS, GROUP_ORDER, principalInvestigator } from '@/lib/realm'

function photoOf(person: Person): string | null {
  return person.isPlaceholderPhoto ? null : person.photoPath
}

function PiCard({ pi }: { pi: Person }) {
  return (
    <article className="grid grid-cols-1 gap-8 rounded-2xl border bg-card p-6 md:grid-cols-[auto_1fr] md:p-8">
      <div className="flex flex-col items-start gap-4">
        <Avatar name={pi.name} src={photoOf(pi)} className="size-28 text-3xl md:size-36" />
        <div className="flex flex-wrap gap-2">
          {pi.links?.email && (
            <Button
              variant="outline"
              size="sm"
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
        <div className="flex flex-col gap-1">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {GROUP_LABELS.PI}
          </p>
          <h3 className="font-serif text-3xl leading-tight">{pi.name}</h3>
          <p className="text-sm text-muted-foreground">{pi.role}</p>
        </div>
        {pi.bio && <p className="max-w-prose leading-relaxed text-pretty">{pi.bio}</p>}
        {pi.interests && pi.interests.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Research interests">
            {pi.interests.map((interest) => (
              <li key={interest} className="rounded-full border bg-secondary px-3 py-1 text-xs">
                {interest}
              </li>
            ))}
          </ul>
        )}

        <details className="group rounded-xl border bg-background">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
            Experience, awards &amp; service
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="grid grid-cols-1 gap-6 border-t px-4 py-5 md:grid-cols-2">
            {pi.experience && pi.experience.length > 0 && (
              <div className="flex flex-col gap-3">
                <h4 className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Experience</h4>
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
                  <h4 className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Awards</h4>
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
                  <h4 className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Service</h4>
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

function MemberCard({ person }: { person: Person }) {
  const papers = person.publicationIds.length
  return (
    <li className="flex items-center gap-4 rounded-xl border bg-card p-4 transition-shadow hover:shadow-md hover:shadow-primary/5">
      <Avatar name={person.name} src={photoOf(person)} className="size-16 text-lg" />
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="font-serif text-lg leading-tight">{person.name}</p>
        <p className="text-sm text-muted-foreground">{person.role}</p>
        {papers > 0 && (
          <p className="font-mono text-xs text-muted-foreground">
            {papers} {papers === 1 ? 'paper' : 'papers'}
          </p>
        )}
      </div>
    </li>
  )
}

export function TeamRoster() {
  const groups = GROUP_ORDER.filter((g) => g !== 'PI' && people[g].length > 0)

  return (
    <section id="people" className="border-t bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">People</p>
            <h2 className="font-serif text-4xl font-light leading-tight tracking-tight text-balance md:text-5xl">
              The team behind <span className="italic">REALM</span>
            </h2>
          </div>
        </div>

        {principalInvestigator && <PiCard pi={principalInvestigator} />}

        {groups.map((group) => (
          <div key={group} className="flex flex-col gap-5">
            <h3 className="flex items-baseline gap-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {GROUP_LABELS[group]}
              <span className="font-mono text-[0.7rem] normal-case tracking-normal">{people[group].length}</span>
            </h3>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
              {people[group].map((person) => (
                <MemberCard key={person.id} person={person} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
