import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import Cursor from './components/Cursor'
import Nav from './components/Nav'
import WhatsAppFloat from './components/WhatsAppFloat'
import ScrollCar from './components/ScrollCar'

import Hero from './sections/Hero'
import StatsBar from './sections/StatsBar'
import Marquee from './sections/Marquee'
import About from './sections/About'
import Services from './sections/Services'
import Why from './sections/Why'
import Gallery from './sections/Gallery'
import PriceList from './sections/PriceList'
import BookEnquiry from './sections/BookEnquiry'
import LocateUs from './sections/LocateUs'
import Footer from './sections/Footer'

import { prefersReducedMotion, setLenis } from './lib/scroll'

gsap.registerPlugin(ScrollTrigger)

function dismissSplash() {
  const splash = document.getElementById('aw-loader')
  if (!splash) return
  const reduced = prefersReducedMotion()
  splash.style.opacity = '0'
  setTimeout(() => splash.remove(), reduced ? 200 : 700)
}

export default function App() {
  useEffect(() => {
    const t = window.setTimeout(dismissSplash, 350)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    const reduced = prefersReducedMotion()

    let lenis: Lenis | null = null
    let raf = 0
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.11, smoothWheel: true })
      setLenis(lenis)
      const loop = (time: number) => {
        lenis!.raf(time)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
      lenis.on('scroll', ScrollTrigger.update)
    }

    let ctx: gsap.Context | undefined
    if (!reduced) {
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            },
          )
        })
        gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
          const items = group.querySelectorAll('.reveal-item')
          if (!items.length) return
          gsap.fromTo(
            items,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.08,
              scrollTrigger: { trigger: group, start: 'top 82%', once: true },
            },
          )
        })
      })
      ScrollTrigger.refresh()
    }

    return () => {
      ctx?.revert()
      cancelAnimationFrame(raf)
      lenis?.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <>
      <Cursor />
      <ScrollCar />
      <Nav />
      <main>
        <Hero />
        <StatsBar />
        <Marquee />
        <About />
        <Services />
        <Why />
        <Gallery />
        <PriceList />
        <BookEnquiry />
        <LocateUs />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
