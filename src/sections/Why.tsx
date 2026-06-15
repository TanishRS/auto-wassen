import { Award, Clock, HandCoins, HeartHandshake, ShieldCheck, Users } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { StarBurst } from '../components/Doodles'

const POINTS = [
  {
    icon: Award,
    title: '10+ years in Kharghar',
    desc: 'Decade-long reputation built on referrals — your neighbours bring their cars here.',
  },
  {
    icon: Users,
    title: 'Trained detailers',
    desc: 'Every tech is trained on paint correction, ceramic application & interior chemistry.',
  },
  {
    icon: ShieldCheck,
    title: 'OEM-safe products',
    desc: 'pH-balanced foams, microfiber-only contact, branded ceramic & PPF stock.',
  },
  {
    icon: Clock,
    title: 'On-time turnaround',
    desc: 'Foam wash in ~45 min, interior detail in a day, ceramics scheduled to the hour.',
  },
  {
    icon: HandCoins,
    title: 'Transparent pricing',
    desc: 'No surprises — full price list on the wall, on this site, on WhatsApp.',
  },
  {
    icon: HeartHandshake,
    title: 'AMC = peace of mind',
    desc: 'Monthly, half-yearly, yearly plans. Drop in, drive out, no thinking required.',
  },
]

export default function Why() {
  return (
    <section id="why" className="relative py-24 sm:py-32 bg-paper-100">
      <div className="container-aw">
        <Reveal className="max-w-3xl mb-14">
          <div className="section-tag mb-5">Why us · 03</div>
          <div className="flex items-start gap-3">
            <h2 className="heading-lg">
              Six reasons owners keep coming back —{' '}
              <span className="serif-it text-brand-500 lowercase">and bring their friends.</span>
            </h2>
            <StarBurst className="w-10 h-10 text-flame-500 shrink-0 mt-2" />
          </div>
        </Reveal>

        <div
          data-stagger
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-950/10 rounded-3xl overflow-hidden border border-ink-950/10"
        >
          {POINTS.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="reveal-item relative bg-paper-50 p-7 group hover:bg-paper-100 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 border border-brand-500/30 text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs text-ink-500">
                  / {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="font-display text-xl tracking-wide mt-5 uppercase">{title}</h3>
              <p className="text-sm text-ink-700 mt-2 leading-relaxed">{desc}</p>
              <div className="absolute inset-x-0 bottom-0 h-[3px] bg-brand-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
