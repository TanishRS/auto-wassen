import { useEffect, useState } from 'react'
import { Menu, X, Phone, Sparkles } from 'lucide-react'
import Logo from './Logo'
import { NAV_LINKS, SITE } from '../lib/site'
import { scrollTo } from '../lib/scroll'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is HTMLElement => !!el,
    )
    if (!sections.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive('#' + entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    scrollTo(href)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled ? 'pt-2' : 'pt-4'
        }`}
      >
        <div className="container-aw">
          <div
            className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 ${
              scrolled
                ? 'bg-paper-50/85 backdrop-blur-md border border-ink-950/10 shadow-card'
                : 'bg-transparent'
            }`}
          >
            <a href="#home" onClick={go('#home')} aria-label="Auto Wassen home">
              <Logo />
            </a>

            <nav className="hidden lg:flex items-center gap-0.5">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={go(l.href)}
                  className={`relative px-3 py-2 text-sm font-semibold transition-colors ${
                    active === l.href ? 'text-ink-950' : 'text-ink-600 hover:text-ink-950'
                  }`}
                >
                  {l.label}
                  {active === l.href && (
                    <span className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-brand-500" />
                  )}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${SITE.phoneDigits}`}
                className="hidden md:inline-flex items-center gap-2 rounded-full border border-ink-950/15 bg-paper-50 px-4 py-2 text-sm font-semibold text-ink-950 hover:bg-ink-950 hover:text-paper-50 transition-colors"
              >
                <Phone className="h-4 w-4" />
                Call
              </a>
              <a
                href="#book"
                onClick={go('#book')}
                className="hidden md:inline-flex items-center gap-2 rounded-full bg-ink-950 px-4 py-2 text-sm font-semibold text-paper-50 hover:bg-brand-500 transition-colors"
              >
                <Sparkles className="h-4 w-4" />
                Book a wash
              </a>
              <button
                onClick={() => setOpen((v) => !v)}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-950/15 bg-paper-50"
                aria-label={open ? 'Close menu' : 'Open menu'}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-30 lg:hidden transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-paper-200/96 backdrop-blur-md" />
        <div className="relative h-full pt-28 px-6 flex flex-col">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={go(l.href)}
                style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}
                className={`flex items-center justify-between border-b border-ink-950/10 py-4 font-display text-3xl tracking-wide transition-all duration-500 ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <span>{l.label.toUpperCase()}</span>
                <span className="font-mono text-xs text-ink-500">0{i + 1}</span>
              </a>
            ))}
          </nav>
          <div className="mt-auto pb-12 flex flex-col gap-3">
            <a href={`tel:${SITE.phoneDigits}`} className="btn-ghost justify-center">
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
            <a href="#book" onClick={go('#book')} className="btn-primary justify-center">
              Book a wash
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
