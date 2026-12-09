import { Em, Kicker, titleClass } from '@/components/ui/section-heading'
import { news, publications } from '@/data/realmData'
import { formatPartialDate } from '@/lib/realm'
import { reveal } from '@/lib/use-reveal'

const pubTitle = new Map(publications.map((p) => [p.id, p.title.split(':')[0]]))

// Partial ISO dates ("2026-08-26", "2026-10", "2026") sort newest-first as strings;
// a bare year sorts after the dated entries within that year.
const sorted = [...news].sort((a, b) => b.date.localeCompare(a.date))

/** 05 / News, as a numbered hairline list. */
export function News() {
  return (
    <section id="news" className="reading-band relative border-t py-24 md:py-36">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[4fr_8fr]">
        <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start" {...reveal()}>
          <Kicker index="05">News</Kicker>
          <h2 className={titleClass}>
            Lab <Em>updates.</Em>
          </h2>
          <p className="max-w-sm leading-relaxed text-foreground/75 text-pretty">
            Paper acceptances, publications, and appointments from across the group.
          </p>
        </div>

        <ol className="flex flex-col border-t">
          {sorted.map((item, i) => (
            <li key={item.id} className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 border-b py-7" {...reveal(Math.min(i, 4))}>
              <span className="pt-0.5 font-mono text-xs text-accent" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-2">
                <time dateTime={item.date} className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {formatPartialDate(item.date)}
                </time>
                <h3 className="text-lg font-medium leading-snug tracking-tight text-pretty">{item.title}</h3>
                <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                {item.relatedPublicationIds && item.relatedPublicationIds.length > 0 && (
                  <ul className="flex flex-wrap gap-2 pt-1" aria-label="Related publications">
                    {item.relatedPublicationIds
                      .filter((id) => pubTitle.has(id))
                      .map((id) => (
                        <li key={id}>
                          <a
                            href={`#pub-${id}`}
                            className="inline-flex min-h-8 items-center rounded-full border px-3 py-1 text-xs transition-colors hover:border-foreground/40"
                          >
                            {pubTitle.get(id)}
                          </a>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
