import { Instagram, Mail, MapPin, Phone } from 'lucide-react'
import Logo from '../components/Logo'
import { NAV_LINKS, SITE } from '../lib/site'
import { scrollTo } from '../lib/scroll'

export default function Footer() {
  return (
    <footer className="relative pt-0 border-t border-ink-950/10 bg-paper-100">
      <div className="divider-tape" />
      <div className="container-aw pt-20 pb-10">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <Logo />
            <p className="mt-4 text-ink-700 leading-relaxed max-w-sm">
              Premium hand washing, polishing & ceramic coating in Kharghar, Navi Mumbai. A decade
              of detailing — one car at a time.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="grid place-items-center h-10 w-10 rounded-xl border border-ink-950/15 bg-paper-50 hover:bg-ink-950 hover:text-paper-50 transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="grid place-items-center h-10 w-10 rounded-xl border border-ink-950/15 bg-paper-50 hover:bg-ink-950 hover:text-paper-50 transition-colors"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="grid place-items-center h-10 w-10 rounded-xl border border-ink-950/15 bg-paper-50 hover:bg-ink-950 hover:text-paper-50 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <div className="mono-tag mb-4">Explore</div>
            <ul className="space-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(l.href)
                    }}
                    className="text-sm text-ink-700 hover:text-ink-950"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mono-tag mb-4">Treatments</div>
            <ul className="space-y-2 text-sm text-ink-700">
              <li>Foam wash</li>
              <li>Interior detailing</li>
              <li>Ceramic coating</li>
              <li>Paint Protection Film</li>
              <li>AMC plans</li>
              <li>Bike care</li>
            </ul>
          </div>

          <div>
            <div className="mono-tag mb-4">Studio</div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-ink-700">
                <MapPin className="h-4 w-4 mt-0.5 text-brand-500 shrink-0" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-500" />
                <a href={`tel:${SITE.phoneDigits}`} className="hover:text-ink-950">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-500" />
                <a href={`mailto:${SITE.email}`} className="hover:text-ink-950">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="my-16 select-none">
          <div className="font-display text-[clamp(3rem,15vw,12rem)] leading-none text-ink-950/10 text-center">
            AUTO <span className="serif-it text-brand-500/30">wassen</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-500">
          <div>© {new Date().getFullYear()} Auto Wassen. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-ink-950">Privacy</a>
            <a href="#" className="hover:text-ink-950">Terms</a>
            <span className="font-mono">v1.0</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
