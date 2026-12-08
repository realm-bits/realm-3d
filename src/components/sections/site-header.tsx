import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { labMetadata } from '@/data/realmData'
import { logo } from '@/lib/brand'
import { cn } from '@/lib/utils'

const navItems = labMetadata.navigation.main
const contactItem = labMetadata.navigation.more.find((item) => item.href === '#contact')
const secondaryItems = labMetadata.navigation.more.filter((item) => item.href !== '#contact')

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b border-hero-line bg-hero text-hero-foreground transition-shadow',
        scrolled && 'shadow-lg shadow-black/20',
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3 text-hero-foreground">
          <span
            aria-hidden="true"
            className="flex h-11 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-sm ring-1 ring-white/10 md:h-12"
          >
            <logo.Mark className="h-full w-auto" />
          </span>
          <span className="font-serif text-2xl font-medium tracking-tight">{labMetadata.acronym}</span>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-hero-muted sm:inline">
            {labMetadata.institution}
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 lg:flex">
            {[...navItems, ...secondaryItems].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-hero-muted transition-colors hover:text-hero-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {contactItem && (
            <a
              href={contactItem.href}
              className="hidden rounded-md border border-hero-line px-3 py-1.5 text-sm text-hero-foreground transition-colors hover:border-accent hover:text-accent sm:inline-block"
            >
              {contactItem.label}
            </a>
          )}
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-md border border-hero-line text-hero-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </nav>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-hero-line lg:hidden"
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-6 py-3">
          {[...navItems, ...labMetadata.navigation.more].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 text-sm text-hero-muted transition-colors hover:text-hero-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
