type Props = { size?: number; className?: string }

export default function Flame({ size = 28, className = '' }: Props) {
  return (
    <span
      className={`flame ${className}`}
      style={{ width: size * 0.78, height: size }}
      aria-hidden
    >
      <span className="flame-shape" />
      <span className="flame-core" />
    </span>
  )
}
