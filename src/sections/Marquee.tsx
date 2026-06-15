const ITEMS = [
  'Foam Wash',
  'Diesel + Regular Wash',
  'Ceramic 1 · 3 · 5 yr',
  'Paint Protection Film',
  'Teflon Coating',
  'Anti-Rust',
  'Interior Detailing',
  'AMC Plans',
  'Headlight Polish',
  'Glass Coating',
]

export default function Marquee() {
  const loop = [...ITEMS, ...ITEMS]
  return (
    <section aria-label="Featured treatments" className="relative py-12 overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-paper-200 to-transparent" />
      <div className="absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-paper-200 to-transparent" />
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span key={i} className="flex items-center gap-6 px-6">
            <span className="font-display text-3xl sm:text-5xl text-ink-950 whitespace-nowrap tracking-tight">
              {item.toUpperCase()}
            </span>
            <span className="text-flame-500 text-3xl">✦</span>
          </span>
        ))}
      </div>
    </section>
  )
}
