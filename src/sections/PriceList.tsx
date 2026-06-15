import { useMemo, useState } from 'react'
import { Check, Crown } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { scrollTo } from '../lib/scroll'
import Flame from '../components/Flame'
import { ArrowDoodle } from '../components/Doodles'

type CarSize = 'small' | 'medium' | 'large'

const SIZE_LABEL: Record<CarSize, string> = {
  small: 'Small car',
  medium: 'Medium car',
  large: 'Large / SUV',
}
const SIZE_HINT: Record<CarSize, string> = {
  small: 'Hatchback · compact sedan',
  medium: 'Sedan · compact SUV',
  large: 'SUV · premium sedan',
}

type Row = {
  name: string
  prices: Record<CarSize, number>
  star?: boolean
  group: 'wash' | 'interior' | 'coating' | 'misc'
}

const ROWS: Row[] = [
  { name: 'Foam wash (regular wash)', prices: { small: 450, medium: 500, large: 550 }, group: 'wash' },
  { name: 'Diesel wash + regular wash', prices: { small: 600, medium: 650, large: 700 }, group: 'wash' },
  { name: 'Detail interior cleaning', prices: { small: 900, medium: 1000, large: 1100 }, group: 'interior' },
  { name: 'Hygiene interior cleaning', prices: { small: 1200, medium: 1300, large: 1400 }, group: 'interior' },
  { name: 'Wax polish', prices: { small: 1200, medium: 1500, large: 2000 }, group: 'coating' },
  { name: 'Teflon coating', prices: { small: 2400, medium: 2700, large: 3000 }, group: 'coating' },
  { name: 'Anti-rust coating', prices: { small: 1800, medium: 2100, large: 2400 }, group: 'coating' },
  { name: 'Ceramic coating · 1 year', prices: { small: 12000, medium: 15000, large: 18000 }, group: 'coating', star: true },
  { name: 'Ceramic coating · 3 year', prices: { small: 15000, medium: 20000, large: 22000 }, group: 'coating', star: true },
  { name: 'Ceramic coating · 5 year', prices: { small: 25000, medium: 30000, large: 35000 }, group: 'coating', star: true },
  { name: 'Paint Protection Film (PPF)', prices: { small: 60000, medium: 70000, large: 80000 }, group: 'coating', star: true },
  { name: 'Engine glaze', prices: { small: 1000, medium: 1200, large: 1500 }, group: 'misc' },
  { name: 'Glass coating', prices: { small: 1200, medium: 1500, large: 1500 }, group: 'misc' },
  { name: 'Headlight polish', prices: { small: 400, medium: 400, large: 400 }, group: 'misc' },
  { name: 'Hard-water removal · glass', prices: { small: 1200, medium: 1500, large: 1500 }, group: 'misc' },
]

const AMC_ROWS: { name: string; price: number; tag: string; hot?: boolean }[] = [
  { name: 'AMC · Monthly', price: 1199, tag: 'Every visit · same low rate' },
  { name: 'AMC · Half-yearly', price: 3499, tag: 'Save vs monthly · 6 months' },
  { name: 'AMC · Yearly', price: 6999, tag: 'Best value · 12 months', hot: true },
]

const BIKE_ROWS = [
  { name: 'Bike wash', price: 100 },
  { name: 'Bike diesel wash', price: 150 },
  { name: 'Bike polish', price: 300 },
  { name: 'Bike teflon coating', price: 500 },
] as const

const GROUP_LABEL: Record<Row['group'], string> = {
  wash: 'Wash',
  interior: 'Interior',
  coating: 'Coating & protection',
  misc: 'Add-ons',
}

function inr(n: number) {
  return '₹' + n.toLocaleString('en-IN')
}

export default function PriceList() {
  const [size, setSize] = useState<CarSize>('medium')

  const groups = useMemo(() => {
    const map = new Map<Row['group'], Row[]>()
    ROWS.forEach((r) => {
      const arr = map.get(r.group) ?? []
      arr.push(r)
      map.set(r.group, arr)
    })
    return Array.from(map.entries())
  }, [])

  return (
    <section id="pricing" className="relative py-24 sm:py-32 bg-paper-100">
      <div className="container-aw">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="section-tag mb-5">Pricing · 05</div>
            <h2 className="heading-lg">
              The full rate card —{' '}
              <span className="serif-it text-brand-500 lowercase">no surprises.</span>
            </h2>
            <p className="text-ink-700 mt-3">
              Pick your car size, see every treatment side by side. Same price on the wall, on
              WhatsApp, and here.
            </p>
          </div>

          <div className="inline-flex rounded-full border-2 border-ink-950 bg-paper-50 p-1">
            {(Object.keys(SIZE_LABEL) as CarSize[]).map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  size === s ? 'bg-ink-950 text-paper-50' : 'text-ink-700 hover:text-ink-950'
                }`}
              >
                {SIZE_LABEL[s]}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="mb-4 flex items-center gap-3 text-sm text-ink-700">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-ink-600">
            now showing
          </span>
          <span className="stamp text-[11px]">{SIZE_LABEL[size]}</span>
          <span className="text-ink-600">{SIZE_HINT[size]}</span>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-3xl border border-ink-950/10 bg-paper-50 overflow-hidden">
            {groups.map(([groupKey, rows], gi) => (
              <div key={groupKey}>
                <div
                  className={`px-5 py-3 bg-paper-200 border-y border-ink-950/10 flex items-center justify-between ${
                    gi === 0 ? 'border-t-0' : ''
                  }`}
                >
                  <span className="mono-tag">{GROUP_LABEL[groupKey]}</span>
                  <span className="text-xs text-ink-500">{rows.length} treatments</span>
                </div>
                {rows.map((r) => (
                  <div
                    key={r.name}
                    className="flex items-center justify-between gap-4 px-5 py-4 border-b border-ink-950/10 last:border-b-0 hover:bg-paper-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {r.star && <Crown className="h-4 w-4 text-flame-500" />}
                      <span className="text-ink-950">{r.name}</span>
                    </div>
                    <div className="font-display text-xl tabular-nums">{inr(r.prices[size])}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <div className="relative rounded-3xl p-6 border-2 border-flame-500 bg-flame-200/40 overflow-hidden">
              <div className="absolute -right-6 -top-6">
                <Flame size={56} />
              </div>
              <div className="absolute top-3 right-3 hand text-2xl text-flame-700 rotate-6">
                hot!
              </div>
              <div className="mono-tag flex items-center gap-2">
                <Crown className="h-3.5 w-3.5 text-flame-500" />
                Best value · AMC
              </div>
              <h3 className="heading-md mt-2">Sign up & forget.</h3>
              <p className="text-sm text-ink-700 mt-2">
                Pick a plan, drop in whenever — your car stays fresh, you stop thinking about it.
              </p>
              <div className="mt-5 space-y-2">
                {AMC_ROWS.map((a) => (
                  <div
                    key={a.name}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 ${
                      a.hot
                        ? 'bg-ink-950 text-paper-50 border-ink-950'
                        : 'bg-paper-50 border-ink-950/10'
                    }`}
                  >
                    <div>
                      <div className="font-display text-base tracking-wide uppercase">{a.name}</div>
                      <div className={`text-[11px] ${a.hot ? 'text-paper-300' : 'text-ink-600'}`}>
                        {a.tag}
                      </div>
                    </div>
                    <div className="font-display text-xl">{inr(a.price)}</div>
                  </div>
                ))}
              </div>
              <button onClick={() => scrollTo('#book')} className="mt-5 btn-flame w-full justify-center">
                Sign up for AMC →
              </button>
              <ArrowDoodle className="absolute -bottom-4 -left-2 w-20 h-12 text-flame-700 opacity-60 -rotate-12" />
            </div>

            <div className="rounded-3xl p-6 border border-ink-950/10 bg-paper-50">
              <div className="mono-tag">Bike care</div>
              <h3 className="font-display text-2xl mt-2 tracking-wide uppercase">
                Two-wheelers welcome.
              </h3>
              <ul className="mt-4 space-y-2">
                {BIKE_ROWS.map((b) => (
                  <li
                    key={b.name}
                    className="flex items-center justify-between text-sm border-b border-ink-950/10 pb-2 last:border-b-0"
                  >
                    <span className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-brand-500" />
                      {b.name}
                    </span>
                    <span className="font-semibold">{inr(b.price)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs text-ink-600">
          * Premium ceramic & PPF prices vary by panel count and paint condition — exact quote
          confirmed on inspection.
        </p>
      </div>
    </section>
  )
}
