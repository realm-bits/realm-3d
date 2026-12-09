import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Mono section label in brass, e.g. "01 / RESEARCH PILLARS". */
export function Kicker({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn('font-mono text-xs uppercase tracking-[0.18em] text-accent', className)}>
      {index && <span>{index} / </span>}
      {children}
    </p>
  )
}

/** Tight sans display heading; wrap one phrase in <Em> for the serif-italic accent. */
export const titleClass =
  'text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-balance sm:text-5xl md:text-6xl'

export function Em({ children, className }: { children: ReactNode; className?: string }) {
  return <em className={cn('font-serif font-normal italic tracking-[-0.01em]', className)}>{children}</em>
}

/** CONTOUR-style pill buttons. */
export const pillPrimary =
  'group inline-flex h-11 items-center gap-3 rounded-full bg-primary pr-1.5 pl-5 text-sm font-medium text-primary-foreground outline-none transition-[background-color,transform] duration-200 hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/60 active:translate-y-px'

export const pillChip =
  'inline-flex size-8 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-200 group-hover:translate-x-0.5'

export const pillOutline =
  'inline-flex h-11 items-center gap-2 rounded-full border border-border bg-transparent px-5 text-sm font-medium text-foreground outline-none transition-colors duration-200 hover:border-foreground/40 hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-ring/60 active:translate-y-px'
