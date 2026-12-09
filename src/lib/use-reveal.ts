import { useEffect, type CSSProperties } from 'react'

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Fades [data-reveal] elements in once, about 15% into the viewport.
 * Armed only when motion is allowed and IntersectionObserver exists (html.motion-ok),
 * so without JS or with reduced motion every element simply renders in its final state.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const root = document.documentElement
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      root.classList.remove('motion-ok')
      return
    }
    root.classList.add('motion-ok')
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Props for a revealed element; `step` staggers siblings by 60ms. */
export function reveal(step = 0): { 'data-reveal': true; style?: CSSProperties } {
  return step > 0
    ? { 'data-reveal': true, style: { ['--reveal-delay' as string]: `${step * 60}ms` } }
    : { 'data-reveal': true }
}
