import { useState } from 'react'
import { CheckCircle2, Loader2, Send, AlertCircle, Phone } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { postToWebhook } from '../lib/webhook'
import { SITE } from '../lib/site'
import Flame from '../components/Flame'
import { ArrowDoodle } from '../components/Doodles'

type Status = 'idle' | 'submitting' | 'ok' | 'error'

const TREATMENTS = [
  'Foam wash',
  'Diesel + regular wash',
  'Interior detailing',
  'Wax polish',
  'Teflon coating',
  'Ceramic coating (1/3/5 yr)',
  'Paint Protection Film',
  'AMC plan',
  'Bike care',
  'Not sure — recommend',
]

export default function BookEnquiry() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [carModel, setCarModel] = useState('')
  const [treatment, setTreatment] = useState(TREATMENTS[0])
  const [preferredTime, setPreferredTime] = useState('')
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
      type: 'booking',
      meta: { carModel: carModel.trim(), treatment, preferredTime: preferredTime.trim() },
    })

    if (result.ok) {
      setStatus('ok')
      setName('')
      setPhone('')
      setEmail('')
      setCarModel('')
      setPreferredTime('')
      setTreatment(TREATMENTS[0])
    } else {
      setStatus('error')
      setError(result.error ?? 'Something went wrong')
    }
  }

  return (
    <section id="book" className="relative py-24 sm:py-32 bg-paper-100">
      <div className="container-aw">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-start">
          <Reveal>
            <div className="section-tag mb-5">Book / Enquire · 06</div>
            <h2 className="heading-lg mb-5">
              Drop your details —{' '}
              <span className="serif-it text-brand-500 lowercase">we'll confirm in minutes.</span>
            </h2>
            <p className="text-ink-700 leading-relaxed">
              Fill in the form, send it on WhatsApp, or call us directly. We'll get back with a slot
              and a quote — same day, usually within the hour.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`tel:${SITE.phoneDigits}`}
                className="flex items-center gap-4 rounded-2xl border border-ink-950/10 bg-paper-50 px-5 py-4 hover:border-brand-500 hover:shadow-card transition-all"
              >
                <div className="grid place-items-center h-11 w-11 rounded-xl bg-brand-500/10 border border-brand-500/30 text-brand-500">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="mono-tag">Call us</div>
                  <div className="font-display text-xl tracking-wide">{SITE.phone}</div>
                </div>
              </a>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-50 px-5 py-4 hover:bg-emerald-100 transition-colors"
              >
                <div className="grid place-items-center h-11 w-11 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-700">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.4-.1-.6.2s-.8.9-.9 1.1c-.2.2-.3.2-.6.1-1.7-.9-2.9-1.5-4-3.5-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5 0-.2-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3.1 4.9 4.2 1.9.7 2.7.8 3.6.7.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 2C6.5 2 2 6.5 2 12c0 1.7.5 3.4 1.3 4.8L2 22l5.3-1.4c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
                  </svg>
                </div>
                <div>
                  <div className="mono-tag">WhatsApp</div>
                  <div className="font-display text-xl tracking-wide">Chat instantly</div>
                </div>
              </a>
            </div>

            <div className="mt-8 flex items-end gap-2">
              <span className="hand text-3xl text-flame-500">we usually reply in &lt;15 min</span>
              <ArrowDoodle className="w-16 h-10 text-brand-500 -rotate-3 opacity-80" />
            </div>

            <div className="mt-6 rounded-2xl border border-ink-950/10 bg-paper-50 p-4">
              <div className="mono-tag mb-1">Open hours</div>
              <div className="font-display tracking-wide text-lg">{SITE.hours.toUpperCase()}</div>
            </div>
          </Reveal>

          <Reveal>
            <form
              onSubmit={submit}
              className="relative rounded-3xl border border-ink-950/10 bg-paper-50 p-6 sm:p-8 overflow-hidden shadow-card"
            >
              <div className="absolute top-4 right-4 stamp text-[10px] bg-brand-50 border-brand-500 text-brand-700 wiggle">
                <Flame size={14} /> Book now
              </div>
              <h3 className="font-display text-2xl tracking-wide uppercase mb-1">Book a wash</h3>
              <p className="text-sm text-ink-600 mb-6">
                We'll send a confirmation to your phone & email.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full name" value={name} onChange={setName} required placeholder="Sanjay R." />
                <Field
                  label="Phone"
                  type="tel"
                  value={phone}
                  onChange={setPhone}
                  required
                  placeholder="+91 ____________"
                  pattern="^[\d +()-]{7,}$"
                />
                <Field
                  label="Email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  required
                  placeholder="you@email.com"
                />
                <Field
                  label="Car make & model"
                  value={carModel}
                  onChange={setCarModel}
                  placeholder="e.g. Hyundai Creta"
                />
              </div>

              <label className="block mt-4">
                <span className="mono-tag">Treatment</span>
                <select
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  className="mt-1.5 w-full rounded-xl bg-paper-100 border border-ink-950/15 px-4 py-3 text-ink-950 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                >
                  {TREATMENTS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <Field
                className="mt-4"
                label="Preferred date / time (optional)"
                value={preferredTime}
                onChange={setPreferredTime}
                placeholder="e.g. Sat 11 AM"
              />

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
                    <Send className="h-4 w-4" /> Send enquiry
                  </>
                )}
              </button>

              {status === 'ok' && (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-emerald-600" />
                  <span>Thanks! Your enquiry is in — we'll be in touch shortly on your phone.</span>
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

              <p className="mt-4 text-[11px] text-ink-500">
                By submitting, you agree to be contacted about your enquiry. We never share your
                details.
              </p>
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
  pattern,
  className = '',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  placeholder?: string
  required?: boolean
  pattern?: string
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
        pattern={pattern}
        className="mt-1.5 w-full rounded-xl bg-paper-100 border border-ink-950/15 px-4 py-3 text-ink-950 placeholder:text-ink-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all"
      />
    </label>
  )
}
