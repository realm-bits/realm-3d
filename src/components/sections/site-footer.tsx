import { labMetadata } from '@/data/realmData'
import { CAMPUS_COORDS } from '@/lib/realm'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative z-10 border-t bg-background text-muted-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-sm font-medium tracking-[0.2em] text-foreground">{labMetadata.acronym}</p>
          <p className="max-w-xs text-sm leading-relaxed">
            {labMetadata.department}, {labMetadata.institution}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {[...labMetadata.navigation.main, ...labMetadata.navigation.more].map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-8 items-center transition-colors hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 font-mono text-[0.65rem] uppercase tracking-[0.14em] sm:flex-row sm:justify-between">
          <p>
            © {year} {labMetadata.fullName}
          </p>
          <p>
            {CAMPUS_COORDS.lat} · {CAMPUS_COORDS.lon}
          </p>
        </div>
        {labMetadata.draftNotice && (
          <p className="mx-auto max-w-6xl px-6 pb-5 text-xs opacity-75">{labMetadata.draftNotice}</p>
        )}
      </div>
    </footer>
  )
}
