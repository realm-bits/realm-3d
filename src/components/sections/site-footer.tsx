import { labMetadata } from '@/data/realmData'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-hero-line bg-hero text-hero-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-serif text-xl text-hero-foreground">{labMetadata.acronym}</p>
          <p className="text-xs">
            {labMetadata.department}, {labMetadata.institution}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {[...labMetadata.navigation.main, ...labMetadata.navigation.more].map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-hero-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-hero-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs sm:flex-row sm:justify-between">
          <p>
            © {year} {labMetadata.fullName}
          </p>
          {labMetadata.draftNotice && <p className="opacity-75">{labMetadata.draftNotice}</p>}
        </div>
      </div>
    </footer>
  )
}
