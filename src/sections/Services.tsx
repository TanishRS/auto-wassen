import { Droplets, Sparkles, ShieldCheck, Layers, Wind, Sun, CarFront, Wrench } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { scrollTo } from '../lib/scroll'
import Flame from '../components/Flame'

const SERVICES = [
  {
    icon: Droplets,
    title: 'Wash & Foam',
    desc: 'Foam wash, diesel + regular wash, hand-finished with soft microfiber.',
    items: ['Foam wash', 'Diesel + regular', 'Tyre & rim'],
  },
  {
    icon: Sparkles,
    title: 'Interior Detail',
    desc: 'Steam, vacuum, shampoo seats, sanitise A/C — back-from-factory clean.',
    items: ['Detail interior', 'Hygiene interior', 'A/C deodorising'],
  },
  {
    icon: ShieldCheck,
    title: 'Ceramic Coating',
    desc: '1 / 3 / 5 year ceramic — slick hydrophobic shine, monsoon-grade.',
    items: ['1 yr · 3 yr · 5 yr', 'Glass coating', 'Anti-rust'],
    hot: true,
  },
  {
    icon: Layers,
    title: 'Paint Protection Film',
    desc: 'PPF for paint armour — invisible self-healing layer over panels.',
    items: ['Full body PPF', 'Hood / bumper', 'Stone-chip safe'],
    hot: true,
  },
  {
    icon: Wind,
    title: 'Polish & Wax',
    desc: 'Wax polish, paint correction, swirl-removal for a deep wet-look.',
    items: ['Wax polish', 'Teflon coating', 'Headlight polish'],
  },
  {
    icon: Sun,
    title: 'Glass & Light',
    desc: 'Hard-water spot removal, headlight restoration, glass coating.',
    items: ['Hard-water', 'Headlight polish', 'Glass coating'],
  },
  {
    icon: CarFront,
    title: 'Bike Care',
    desc: 'Bike wash, polish & teflon — same showroom-grade attention.',
    items: ['Wash · ₹100', 'Polish · ₹300', 'Teflon · ₹500'],
  },
  {
    icon: Wrench,
    title: 'AMC Plans',
    desc: 'Monthly, half-yearly & yearly maintenance — best value for daily drivers.',
    items: ['Monthly · ₹1,199', 'Half-yr · ₹3,499', 'Yearly · ₹6,999'],
    hot: true,
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="container-aw">
        <Reveal className="max-w-3xl mb-14">
          <div className="section-tag mb-5">What we do · 02</div>
          <h2 className="heading-lg">
            Eight ways to make your car look{' '}
            <span className="serif-it text-brand-500 lowercase">brand new</span>.
          </h2>
          <p className="text-ink-700 text-lg mt-4">
            Pick a quick wash before a meeting, a full ceramic before monsoon, or lock in an AMC and
            forget about it. Whatever your car needs — we have a treatment for it.
          </p>
        </Reveal>

        <div data-stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map(({ icon: Icon, title, desc, items, hot }, i) => (
            <article
              key={title}
              className="reveal-item card card-hover group relative overflow-hidden"
            >
              <div className="absolute right-3 top-3 font-mono text-[10px] tracking-[0.3em] uppercase text-ink-500">
                / {String(i + 1).padStart(2, '0')}
              </div>
              {hot && (
                <div className="absolute -right-1 -top-1">
                  <Flame size={24} />
                </div>
              )}
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-paper-200 border border-ink-950/10 group-hover:bg-brand-500 group-hover:border-brand-500 group-hover:text-white transition-all">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl tracking-wide mt-5 uppercase">{title}</h3>
              <p className="text-sm text-ink-700 mt-2 leading-relaxed">{desc}</p>
              <ul className="mt-4 space-y-1.5">
                {items.map((it) => (
                  <li
                    key={it}
                    className="text-xs text-ink-700 flex items-center gap-2 before:content-['→'] before:text-brand-500 before:font-bold"
                  >
                    {it}
                  </li>
                ))}
              </ul>
              <div className="mt-5 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-brand-500 to-flame-500 transition-all duration-500" />
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-ink-950/25 bg-paper-50 p-6">
          <div>
            <div className="font-display text-2xl tracking-wide uppercase">
              Not sure what your car needs?
            </div>
            <div className="text-sm text-ink-700 mt-1">
              Bring it in for a free 5-min walk-around — we'll tell you exactly what's worth doing.
            </div>
          </div>
          <button onClick={() => scrollTo('#book')} className="btn-primary shine">
            Book a consultation →
          </button>
        </div>
      </div>
    </section>
  )
}
