import { useState } from 'react'
import { MapPin, Navigation, Loader2, CheckCircle2, AlertCircle, Send, Clock } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { postToWebhook } from '../lib/webhook'
import { SITE } from '../lib/site'

type Status = 'idle' | 'submitting' | 'ok' | 'error'

export default function LocateUs() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [from, setFrom] = useState('')
  const [note, setNote] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (status === 'submitting') return
    setStatus('submitting')
    setError(null)

    const result = await postToWebhook({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      type: 'locate',
      meta: { from: from.trim(), note: note.trim() },
    })

    if (result.ok) {
      setStatus('ok')
      setName('')
      setPhone('')
      setEmail('')
      setFrom('')
      setNote('')
    } else {
      setStatus('error')
      setError(result.error ?? 'Something went wrong')
    }
  }

  return (
    <section id="locate" className="relative py-24 sm:py-32">
      <div className="container-aw">
        <Reveal className="max-w-3xl mb-10">
          <div className="section-tag mb-5">Find us · 07</div>
          <h2 className="heading-lg">
            We're in Kharghar —{' '}
            <span className="serif-it text-brand-500 lowercase">
              two minutes from Hiranandani Towers.
            </span>
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-6">
          <Reveal>
            <div className="rounded-3xl border border-ink-950/10 bg-paper-50 overflow-hidden shadow-card">
              <div className="relative aspect-[16/11]">
                <iframe
                  src={SITE.mapsEmbed}
                  title="Auto Wassen location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <div className="p-6 grid sm:grid-cols-2 gap-5">
                <div className="flex items-start gap-3">
                  <div className="grid place-items-center h-10 w-10 rounded-xl bg-brand-500/10 border border-brand-500/30 text-brand-500 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="mono-tag">Address</div>
                    <div className="text-sm mt-1 leading-relaxed">{SITE.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="grid place-items-center h-10 w-10 rounded-xl bg-brand-500/10 border border-brand-500/30 text-brand-500 shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="mono-tag">Hours</div>
                    <div className="text-sm mt-1">{SITE.hours}</div>
                  </div>
                </div>
              </div>
              <div className="p-6 pt-0 flex flex-wrap gap-3">
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Navigation className="h-4 w-4" />
                  Open in Google Maps
                </a>
                <a href={`tel:${SITE.phoneDigits}`} className="btn-ghost">
                  Call the studio
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <form
              onSubmit={submit}
              className="rounded-3xl border border-ink-950/10 bg-paper-50 p-6 sm:p-8 h-full flex flex-col shadow-card"
            >
              <h3 className="font-display text-2xl tracking-wide uppercase">
                Need directions / pickup?
              </h3>
              <p className="text-sm text-ink-600 mt-1 mb-6">
                Tell us where you're coming from — we'll WhatsApp you a pin and the easiest route.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Your name" value={name} onChange={setName} required placeholder="Your name" />
                <Field
                  label="Phone"
                  type="tel"
                  value={phone}
                  onChange={setPhone}
                  required
                  placeholder="+91 ____________"
                />
                <Field
                  label="Email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  required
                  placeholder="you@email.com"
                  className="sm:col-span-2"
                />
                <Field
                  label="Coming from"
                  value={from}
                  onChange={setFrom}
                  placeholder="e.g. Sector 7, Belapur, Panvel…"
                  className="sm:col-span-2"
                />
              </div>

              <label className="block mt-4">
                <span className="mono-tag">Note (optional)</span>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Anything we should know?"
                  className="mt-1.5 w-full rounded-xl bg-paper-100 border border-ink-950/15 px-4 py-3 text-ink-950 placeholder:text-ink-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 resize-none"
                />
              </label>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-6 btn-blue w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Send directions request
                  </>
                )}
              </button>

              {status === 'ok' && (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-emerald-600" />
                  <span>Got it — we'll WhatsApp you the location pin shortly.</span>
                </div>
              )}
              {status === 'error' && (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-50 px-4 py-3 text-sm text-rose-900">
                  <AlertCircle className="h-4 w-4 mt-0.5 text-rose-600" />
                  <span>
                    {error ?? 'Could not send right now.'} Please WhatsApp us at {SITE.phone}.
                  </span>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  required,
  className = '',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  placeholder?: string
  required?: boolean
  className?: string
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mono-tag">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-1.5 w-full rounded-xl bg-paper-100 border border-ink-950/15 px-4 py-3 text-ink-950 placeholder:text-ink-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all"
      />
    </label>
  )
}
