import { useEffect, useRef } from 'react'
import { Phone, MapPin } from 'lucide-react'
import gsap from 'gsap'
import { SITE } from '../lib/site'
import { scrollTo, prefersReducedMotion } from '../lib/scroll'
import { ArrowDoodle, CircleMark, SpeedLines } from '../components/Doodles'
import Flame from '../components/Flame'

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-word]', {
        yPercent: 110,
        opacity: 0,
        stagger: 0.07,
        duration: 0.95,
        ease: 'power4.out',
        delay: 0.15,
      })
      gsap.from('[data-hero-tag]', { y: 12, opacity: 0, duration: 0.7, ease: 'power3.out' })
      gsap.from('[data-hero-sub]', { y: 14, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.55 })
      gsap.from('[data-hero-cta] > *', {
        y: 14,
        opacity: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: 'power3.out',
        delay: 0.7,
      })
      gsap.from('[data-hero-card]', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.4 })
      gsap.from('[data-hero-stamp]', {
        scale: 0,
        rotate: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
        delay: 1.05,
      })
      gsap.from('[data-hero-doodle]', {
        scale: 0.6,
        opacity: 0,
        duration: 0.7,
        ease: 'back.out(2)',
        delay: 1.1,
      })
      gsap.to('[data-hero-car-bg]', { x: '110vw', duration: 28, repeat: -1, ease: 'none' })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-36 sm:pb-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 grid-paper opacity-60" />
      <div
        data-hero-car-bg
        className="pointer-events-none absolute -bottom-2 sm:bottom-10 left-[-25%] -z-10 opacity-[0.07]"
      >
        <BigCar />
      </div>
      <div className="pointer-events-none absolute -top-32 -right-20 h-[460px] w-[460px] rounded-full bg-soft-glow -z-10" />

      <div className="container-aw">
        <div data-hero-tag className="flex flex-wrap items-center gap-3 mb-7">
          <span className="section-tag">Kharghar · Navi Mumbai</span>
          <span className="hand text-2xl text-brand-500">— since 2014</span>
          <span className="stamp wiggle text-[11px]">10 yrs · 5,000+ cars</span>
        </div>

        <h1 className="heading-xl relative">
          <span className="block overflow-hidden">
            <span data-hero-word className="inline-block">Showroom</span>
          </span>
          <span className="block overflow-hidden relative">
            <span data-hero-word className="inline-block underline-scribble">
              <span className="serif-it font-normal text-brand-500 lowercase">shine</span>
            </span>
            <span data-hero-word className="inline-block">.</span>{' '}
            <span data-hero-word className="inline-block">Every</span>
            <span
              data-hero-doodle
              className="hidden md:inline-block ml-2 align-middle text-flame-500"
            >
              <Flame size={42} />
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-word className="inline-block">single</span>{' '}
            <span data-hero-word className="inline-block">wash.</span>
          </span>
        </h1>

        <div className="mt-10 grid lg:grid-cols-[1.05fr_1fr] gap-10 items-start">
          <div>
            <p data-hero-sub className="text-lg sm:text-xl text-ink-700 leading-relaxed max-w-xl">
              Hand-washed foam, ceramic that survives Mumbai monsoons, interiors that smell like a
              new showroom.{' '}
              <span className="serif-it text-ink-950">No tunnels. No shortcuts.</span> Just
              detailers who treat your car like their own.
            </p>

            <div data-hero-cta className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#book"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#book')
                }}
                className="btn-primary shine"
              >
                Book a wash
                <span className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-paper-50 text-xs">
                  →
                </span>
              </a>
              <a href={`tel:${SITE.phoneDigits}`} className="btn-ghost">
                <Phone className="h-4 w-4" />
                {SITE.phone}
              </a>
              <span
                data-hero-doodle
                className="hidden sm:inline-flex items-end text-ink-700 -translate-y-1"
              >
                <ArrowDoodle className="w-20 h-12 -rotate-6 opacity-70" />
                <span className="hand text-2xl text-flame-500 -ml-3 mt-2">try us!</span>
              </span>
            </div>

            <div className="mt-10 flex items-center gap-4 text-sm text-ink-700">
              <SpeedLines className="w-16 h-10 text-flame-500" />
              <div>
                <div className="font-display text-2xl text-ink-950 leading-none">
                  4.2 <span className="text-flame-500">★</span>
                  <span className="text-ink-500 mx-2">·</span> 100+ reviews
                </div>
                <div className="font-mono text-[11px] tracking-[0.3em] uppercase text-ink-600 mt-1.5">
                  Justdial · Google · word of mouth
                </div>
              </div>
            </div>
          </div>

          <div data-hero-card className="relative">
            <div className="absolute -top-4 left-6 z-10" data-hero-stamp>
              <div className="stamp text-[11px] bg-flame-200 border-flame-500 text-flame-700 wiggle">
                <Flame size={16} /> Walk-ins welcome
              </div>
            </div>
            <CircleMark className="absolute -top-2 -right-2 w-44 h-14 text-brand-500 opacity-70 -rotate-6 hidden sm:block" />
            <div className="card overflow-hidden">
              <div className="absolute -top-1.5 inset-x-6 flex justify-between">
                {Array.from({ length: 18 }).map((_, i) => (
                  <span key={i} className="block h-3 w-3 rounded-full bg-paper-200" />
                ))}
              </div>

              <div className="flex items-center justify-between mb-3 mt-3">
                <span className="mono-tag">Service ticket</span>
                <span className="font-mono text-xs text-ink-700">№ 0014</span>
              </div>
              <h3 className="heading-md mb-4">Today at the studio</h3>

              <ul className="divide-y divide-ink-950/10">
                <Row title="Foam wash" tag="45 min" price="₹500" />
                <Row title="Ceramic 3-yr" tag="In bay 2" price="₹20,000" hot />
                <Row title="Hygiene interior" tag="Same day" price="₹1,300" />
                <Row title="Bike wash" tag="20 min" price="₹100" />
              </ul>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <Mini num="9–9" label="Open daily" />
                <Mini num="10+" label="Years" />
                <Mini num="3" label="Bays" />
              </div>

              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-center justify-between rounded-2xl bg-paper-200 px-4 py-3 hover:bg-paper-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-brand-500" />
                  <span className="text-sm font-medium">Sector 7, Kharghar</span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-ink-600">
                  open in maps →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 divider-tape opacity-90" />
    </section>
  )
}

function Row({ title, tag, price, hot }: { title: string; tag: string; price: string; hot?: boolean }) {
  return (
    <li className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        {hot && <Flame size={20} />}
        <div>
          <div className="font-display text-lg tracking-wide">{title.toUpperCase()}</div>
          <div className="font-mono text-[10px] tracking-[0.28em] uppercase text-ink-600">{tag}</div>
        </div>
      </div>
      <div className="font-display text-xl">{price}</div>
    </li>
  )
}

function Mini({ num, label }: { num: string; label: string }) {
  return (
    <div className="rounded-2xl bg-paper-200 px-2 py-3">
      <div className="font-display text-2xl text-ink-950">{num}</div>
      <div className="font-mono text-[9px] tracking-[0.28em] uppercase text-ink-600 mt-0.5">
        {label}
      </div>
    </div>
  )
}

function BigCar() {
  return (
    <svg width="900" height="280" viewBox="0 0 900 280" aria-hidden>
      <g fill="#0B0F17">
        <path d="M50 200h20l40-90c10-22 30-34 56-34h360c26 0 48 12 62 34l60 90h80c30 0 54 24 54 54v24H50v-24c0-30 24-54 0-54z" />
        <circle cx="200" cy="240" r="38" />
        <circle cx="700" cy="240" r="38" />
      </g>
    </svg>
  )
}
