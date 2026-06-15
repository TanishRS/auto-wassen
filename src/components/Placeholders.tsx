type Props = {
  label?: string
  className?: string
  ratio?: 'square' | 'wide' | 'tall' | 'video'
  index?: number
}

const ratioMap: Record<NonNullable<Props['ratio']>, string> = {
  square: 'aspect-square',
  wide: 'aspect-[16/10]',
  tall: 'aspect-[3/4]',
  video: 'aspect-video',
}

const PALETTES = [
  { a: '#DCE7FF', b: '#9CBEFF', label: '#0937AD' },
  { a: '#FFEFD5', b: '#FFC872', label: '#7A3A00' },
  { a: '#E4F2E8', b: '#9FD9B4', label: '#0E5530' },
  { a: '#FBE2E2', b: '#F4A4A4', label: '#7A1212' },
  { a: '#EDE4F5', b: '#C6A3E6', label: '#3D1A66' },
]

export function PhotoPlaceholder({ label = 'Photo', className = '', ratio = 'wide', index = 0 }: Props) {
  const p = PALETTES[index % PALETTES.length]
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-ink-950/10 ${ratioMap[ratio]} ${className}`}
      style={{
        background: `
          radial-gradient(60% 60% at 30% 25%, ${p.b} 0%, transparent 65%),
          radial-gradient(45% 50% at 80% 80%, ${p.a} 0%, transparent 60%),
          linear-gradient(135deg, #FBFAF5, #F4F1E9)
        `,
      }}
    >
      <div className="absolute inset-0 grid-paper opacity-40 mix-blend-multiply" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center px-4">
          <div className="font-mono text-[10px] tracking-[0.32em] uppercase mb-1" style={{ color: p.label }}>
            Image · {String(index + 1).padStart(2, '0')}
          </div>
          <div className="font-display text-xl tracking-wide" style={{ color: p.label }}>
            {label.toUpperCase()}
          </div>
        </div>
      </div>
      <div className="absolute left-3 top-3 h-2 w-2 rounded-full bg-ink-950" />
      <div className="absolute right-3 top-3 mono-tag">aw · 35mm</div>
    </div>
  )
}
