import { news, publications } from '@/data/realmData'
import { formatPartialDate } from '@/lib/realm'

const pubTitle = new Map(publications.map((p) => [p.id, p.title.split(':')[0]]))

// Partial ISO dates ("2026-08-26", "2026-10", "2026") sort newest-first as strings;
// a bare year sorts after the dated entries within that year.
const sorted = [...news].sort((a, b) => b.date.localeCompare(a.date))

export function News() {
  return (
    <section id="news" className="border-t bg-background py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[4fr_8fr]">
        <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">News</p>
          <h2 className="font-serif text-4xl font-light leading-tight tracking-tight text-balance md:text-5xl">
            Lab updates
          </h2>
          <p className="max-w-sm leading-relaxed text-muted-foreground text-pretty">
            Paper acceptances, publications, and appointments from across the group.
          </p>
        </div>

        <ol className="flex flex-col border-l">
          {sorted.map((item) => (
            <li key={item.id} className="relative flex flex-col gap-2 pb-10 pl-8 last:pb-0">
              <span
                className="absolute top-1.5 -left-[5px] size-2.5 rounded-full border-2 border-background bg-accent"
                aria-hidden="true"
              />
              <time dateTime={item.date} className="font-mono text-xs text-muted-foreground">
                {formatPartialDate(item.date)}
              </time>
              <h3 className="font-serif text-xl leading-snug text-pretty">{item.title}</h3>
              <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
              {item.relatedPublicationIds && item.relatedPublicationIds.length > 0 && (
                <ul className="flex flex-wrap gap-2 pt-1" aria-label="Related publications">
                  {item.relatedPublicationIds
                    .filter((id) => pubTitle.has(id))
                    .map((id) => (
                      <li key={id}>
                        <a
                          href={`#pub-${id}`}
                          className="inline-flex rounded-full border bg-card px-3 py-1 text-xs transition-colors hover:border-foreground/30"
                        >
                          {pubTitle.get(id)}
                        </a>
                      </li>
                    ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
