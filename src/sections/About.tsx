import { Reveal } from '../components/Reveal'
import { PhotoPlaceholder } from '../components/Placeholders'
import { ArrowDoodle } from '../components/Doodles'
import Flame from '../components/Flame'

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-aw">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
          <Reveal className="order-2 lg:order-1">
            <div className="section-tag mb-5">About · 01</div>
            <h2 className="heading-lg mb-6">
              A detailing studio that{' '}
              <span className="serif-it text-brand-500 lowercase">obsesses</span> over the finish.
            </h2>
            <p className="text-ink-700 leading-relaxed text-lg">
              For over a decade, Auto Wassen has been the go-to address in Kharghar for owners who
              don't settle for an automated tunnel wash. Every car gets a hand-touch process — the
              right pH foam, the right pad, the right pressure — so paint stays glossy, plastics
              stay deep-black, and interiors smell like a new showroom.
            </p>
            <p className="text-ink-700 leading-relaxed mt-4">
              From a quick foam wash before a Sunday drive to a 5-year ceramic that survives Mumbai
              monsoons, we build the right plan for your car, your budget, and your schedule. Walk
              in for a single wash, or lock it in with our monthly / yearly AMC.
            </p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                ['pH-balanced', 'foams & shampoos'],
                ['Soft-touch', 'microfiber & pads'],
                ['OEM-safe', 'ceramic & PPF'],
              ].map(([title, sub]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-ink-950/10 bg-paper-50 p-4 hover:border-brand-500/50 transition-colors"
                >
                  <div className="font-display tracking-wide text-base">{title?.toUpperCase()}</div>
                  <div className="text-xs text-ink-600 mt-1">{sub}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-end gap-2 text-ink-700">
              <span className="hand text-3xl text-flame-500">drop your car off →</span>
              <ArrowDoodle className="w-16 h-10 text-brand-500 -rotate-3 opacity-80" />
            </div>
          </Reveal>

          <Reveal className="order-1 lg:order-2">
            <div className="relative">
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <PhotoPlaceholder label="Foam wash" ratio="tall" index={0} />
                  <span className="absolute -left-3 -top-3 stamp text-[10px] bg-flame-200 border-flame-500 text-flame-700 wiggle">
                    <Flame size={14} /> bay 1
                  </span>
                </div>
                <div className="flex flex-col gap-3 pt-8">
                  <PhotoPlaceholder label="Interior detail" ratio="wide" index={1} />
                  <PhotoPlaceholder label="Ceramic finish" ratio="square" index={2} />
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 hidden sm:flex items-center gap-3 rounded-2xl bg-paper-50 border border-ink-950/10 px-4 py-3 shadow-card">
                <span className="relative grid place-items-center h-9 w-9 rounded-full bg-flame-500">
                  <span className="absolute h-9 w-9 rounded-full bg-flame-500/40 animate-ping" />
                  <span className="relative h-2 w-2 rounded-full bg-white" />
                </span>
                <div>
                  <div className="font-display tracking-wide text-base">LIVE WASH BAYS</div>
                  <div className="text-xs text-ink-600">Drop in or pre-book</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
