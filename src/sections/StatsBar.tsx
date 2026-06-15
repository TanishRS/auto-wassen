import { useEffect, useRef, useState } from 'react'
import { Squiggle } from '../components/Doodles'

const STATS = [
  { value: 5000, suffix: '+', label: 'Cars detailed' },
  { value: 100, suffix: '+', label: '5★ reviews' },
  { value: 10, suffix: ' yrs', label: 'In Kharghar' },
  { value: 19, suffix: '', label: 'Treatments' },
]

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start) return
    const t0 = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(target * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, start, duration])
  return value
}

function StatItem({ value, suffix, label, accent }: (typeof STATS)[number] & { accent: boolean }) {
  const [start, setStart] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const display = useCountUp(value, start)

  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setStart(true)),
      { threshold: 0.4 },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="px-6 py-8 sm:py-10 flex-1 min-w-[150px] text-center">
      <div className="font-display text-5xl sm:text-6xl text-ink-950 leading-none">
        {display.toLocaleString('en-IN')}
        <span className={accent ? 'text-flame-500' : 'text-brand-500'}>{suffix}</span>
      </div>
      <div className="mt-3 mono-tag">{label}</div>
    </div>
  )
}

export default function StatsBar() {
  return (
    <section className="relative">
      <div className="container-aw">
        <div className="relative rounded-3xl bg-paper-50 border border-ink-950/10 overflow-hidden shadow-card">
          <Squiggle className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-3 text-brand-500 opacity-60" />
          <div className="flex flex-wrap items-center justify-between divide-y sm:divide-y-0 sm:divide-x divide-ink-950/10">
            {STATS.map((s, i) => (
              <StatItem key={s.label} {...s} accent={i % 2 === 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
