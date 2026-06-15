import type Lenis from 'lenis'

let lenis: Lenis | null = null

export function setLenis(instance: Lenis | null) {
  lenis = instance
}

export function getLenis() {
  return lenis
}

export function scrollTo(target: string | HTMLElement, opts?: { offset?: number }) {
  if (lenis) {
    lenis.scrollTo(target, { offset: opts?.offset ?? -72, duration: 1.2 })
    return
  }
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY + (opts?.offset ?? -72)
  window.scrollTo({ top: y, behavior: 'smooth' })
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
