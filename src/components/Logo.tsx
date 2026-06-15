type Props = { className?: string; mark?: boolean }

export default function Logo({ className = '', mark = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden
        className="relative grid place-items-center h-9 w-9 rounded-xl bg-ink-950"
      >
        <span className="font-display text-[15px] tracking-wider text-paper-50 leading-none">
          AW
        </span>
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-flame-500 shadow-[0_0_10px_rgba(255,122,31,0.6)]" />
      </span>
      {!mark && (
        <span className="leading-none">
          <span className="block font-display text-[20px] tracking-wide text-ink-950">
            AUTO <span className="serif-it text-brand-500 -ml-0.5">wassen</span>
          </span>
          <span className="block mt-0.5 font-mono text-[9px] tracking-[0.3em] uppercase text-ink-600">
            Kharghar · since 2014
          </span>
        </span>
      )}
    </span>
  )
}
