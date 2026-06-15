import { useEffect, useRef, useState } from 'react'

/**
 * A vertical rail on the right edge with a tiny car that slides
 * from the top of the page to the bottom as the user scrolls.
 * Replaces the native scrollbar (hidden in index.css).
 */
export default function ScrollCar() {
  const [progress, setProgress] = useState(0)
  const [bouncing, setBouncing] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const lastY = useRef(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      const max = (document.documentElement.scrollHeight - window.innerHeight) || 1
      const p = Math.min(1, Math.max(0, window.scrollY / max))
      setProgress(p)
      // little bounce when scrolling — bobbing of suspension
      const dy = Math.abs(window.scrollY - lastY.current)
      if (dy > 0) setBouncing(true)
      lastY.current = window.scrollY
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', update)
    update()

    let stopT: number | undefined
    const onStop = () => {
      if (stopT) window.clearTimeout(stopT)
      stopT = window.setTimeout(() => setBouncing(false), 120)
    }
    window.addEventListener('scroll', onStop, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', onStop)
      cancelAnimationFrame(raf)
      if (stopT) window.clearTimeout(stopT)
    }
  }, [])

  const TOP = 80
  const BOTTOM = 80
  const railHeight = `calc(100vh - ${TOP + BOTTOM}px)`

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed right-3 sm:right-5 top-20 bottom-20 z-30 hidden md:block"
    >
      <div className="relative w-6" style={{ height: railHeight }}>
        {/* dashed lane */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-[repeating-linear-gradient(180deg,#0B0F17_0_8px,transparent_8px_18px)] opacity-40" />
        {/* rail caps */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-1 w-3 h-[3px] bg-ink-950 rounded-full" />
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-3 h-[3px] bg-ink-950 rounded-full" />

        {/* The car */}
        <div
          className="absolute left-1/2 -translate-x-1/2 transition-[top] duration-150 ease-out"
          style={{ top: `calc(${progress * 100}% - 14px)` }}
        >
          <div className={bouncing ? 'animate-pulse' : ''}>
            <CarMark />
          </div>
        </div>

        {/* percent label */}
        <div
          className="absolute right-full mr-3 font-mono text-[10px] tracking-widest text-ink-700"
          style={{ top: `calc(${progress * 100}% - 5px)` }}
        >
          {String(Math.round(progress * 100)).padStart(2, '0')}%
        </div>
      </div>
    </div>
  )
}

function CarMark() {
  return (
    <svg width="34" height="22" viewBox="0 0 58 26" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3 18h2l3-8c.7-2 2.4-3 4.5-3h22c2 0 3.6 1 4.6 2.6L43 18h6c1.6 0 3 1.4 3 3v2H3v-3a2 2 0 0 1 0-2z"
        fill="#1E5EFF"
      />
      <path
        d="M14 11l-2.5 6h13V11H14zm12 0v6h17l-2.5-5c-.6-1-1.5-1-2-1H26z"
        fill="#9CBEFF"
      />
      <circle cx="15" cy="22" r="3.5" fill="#0B0F17" />
      <circle cx="15" cy="22" r="1.4" fill="#F4F1E9" />
      <circle cx="43" cy="22" r="3.5" fill="#0B0F17" />
      <circle cx="43" cy="22" r="1.4" fill="#F4F1E9" />
    </svg>
  )
}
