import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { labMetadata } from '@/data/realmData'
import { logo } from '@/lib/brand'
import { cn } from '@/lib/utils'

const navItems = labMetadata.navigation.main
const contactItem = labMetadata.navigation.more.find((item) => item.href === '#contact')
const secondaryItems = labMetadata.navigation.more.filter((item) => item.href !== '#contact')
const sectionIds = [...navItems, ...secondaryItems].map((item) => item.href.slice(1))

/** Floating pill nav (CONTOUR-style) with an active-section indicator. */
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section that crosses the upper third of the viewport.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )
    for (const id of ['top', ...sectionIds]) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node
      if (!panel.current?.contains(target) && !menuButton.current?.contains(target)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-6 md:pt-4">
      <div
        className={cn(
          'glass pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full py-1.5 pr-1.5 pl-2 transition-shadow duration-300',
          scrolled && 'shadow-lg shadow-black/30',
        )}
      >
        <a
          href="#top"
          className="flex items-center gap-3 rounded-full text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
        >
          <span aria-hidden="true" className="flex h-9 shrink-0 items-center justify-center rounded-full bg-white px-2 py-1">
            <logo.Mark className="h-full w-auto" />
          </span>
          <span className="font-mono text-sm font-medium tracking-[0.2em]">{labMetadata.acronym}</span>
          <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground xl:inline">
            {labMetadata.institution}
          </span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 lg:flex">
            {[...navItems, ...secondaryItems].map((item) => {
              const isActive = active === item.href.slice(1)
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative inline-flex h-9 items-center rounded-full px-3 text-sm outline-none transition-colors duration-200 focus-visible:ring-3 focus-visible:ring-ring/60',
                      isActive ? 'bg-foreground/8 text-foreground' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent transition-opacity duration-200',
                        isActive ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
          {contactItem && (
            <a
              href={contactItem.href}
              className="hidden h-9 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/60 sm:inline-flex"
            >
              {contactItem.label}
            </a>
          )}
          <button
            ref={menuButton}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/60 lg:hidden"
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
        ref={panel}
        id="mobile-nav"
        hidden={!open}
        className="glass pointer-events-auto mx-auto mt-2 max-w-6xl rounded-3xl lg:hidden"
      >
        <ul className="flex flex-col px-5 py-3">
          {[...navItems, ...labMetadata.navigation.more].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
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
