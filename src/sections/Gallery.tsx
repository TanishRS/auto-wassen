import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { PhotoPlaceholder } from '../components/Placeholders'
import { Squiggle } from '../components/Doodles'

type Tag = 'all' | 'wash' | 'interior' | 'ceramic' | 'ppf'

const ITEMS: { tag: Exclude<Tag, 'all'>; label: string; ratio: 'wide' | 'tall' | 'square' }[] = [
  { tag: 'wash', label: 'Foam wash — sedan', ratio: 'wide' },
  { tag: 'ceramic', label: '3-yr ceramic finish', ratio: 'tall' },
  { tag: 'interior', label: 'Seat shampoo & steam', ratio: 'square' },
  { tag: 'ppf', label: 'PPF · hood & bumper', ratio: 'wide' },
  { tag: 'wash', label: 'Diesel + regular wash', ratio: 'square' },
  { tag: 'ceramic', label: 'Hydrophobic beading', ratio: 'tall' },
  { tag: 'interior', label: 'Dashboard detail', ratio: 'wide' },
  { tag: 'ppf', label: 'Self-healing film', ratio: 'square' },
  { tag: 'wash', label: 'Engine bay shine', ratio: 'wide' },
]

const FILTERS: { key: Tag; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'wash', label: 'Wash & foam' },
  { key: 'interior', label: 'Interior' },
  { key: 'ceramic', label: 'Ceramic' },
  { key: 'ppf', label: 'PPF' },
]

export default function Gallery() {
  const [tag, setTag] = useState<Tag>('all')
  const visible = ITEMS.filter((i) => tag === 'all' || i.tag === tag)

  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      <div className="container-aw">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="section-tag mb-5">The work · 04</div>
            <h2 className="heading-lg">
              Before · during · after —{' '}
              <span className="serif-it text-brand-500 lowercase">our daily output.</span>
            </h2>
            <Squiggle className="w-40 h-3 text-flame-500 mt-3" />
            <p className="text-ink-700 mt-3">
              Real cars, real finishes — straight from the wash bay. Placeholder slots for now;
              we'll swap them with shoot-day photos.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setTag(f.key)}
                className={`rounded-full px-4 py-2 text-sm font-semibold border-2 transition-all ${
                  tag === f.key
                    ? 'border-ink-950 bg-ink-950 text-paper-50'
                    : 'border-ink-950/15 bg-paper-50 text-ink-700 hover:border-ink-950'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px] sm:auto-rows-[220px]">
          {visible.map((item, i) => (
            <div
              key={`${item.label}-${i}`}
              className={`group relative ${
                item.ratio === 'tall'
                  ? 'row-span-2'
                  : item.ratio === 'wide' && i % 5 === 0
                  ? 'col-span-2'
                  : ''
              }`}
            >
              <PhotoPlaceholder
                label={item.label}
                ratio={item.ratio}
                index={i}
                className="h-full w-full"
              />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-paper-50/95 border border-ink-950/10 px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs font-semibold">{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-brand-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
