import { useState } from 'react'
import type { FormEvent } from 'react'
import Reveal from './Reveal'

const inputClass =
  'w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-400 outline-none transition-colors focus:border-white/50 focus:bg-white/10'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    // TODO: send to your backend / Formspree / email service here
    form.reset()
    setSent(true)
  }

  return (
    <section id="contact" className="px-6 py-24 md:px-12 lg:px-16">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="liquid-glass rounded-2xl border border-white/15 p-8 md:p-12">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-gray-400">Contact</p>
            <h2 className="mb-3 text-3xl font-normal md:text-5xl" style={{ letterSpacing: '-0.03em' }}>
              Ready to automate?
            </h2>
            <p className="mb-8 text-gray-300">
              Book a free automation audit — we&apos;ll show you exactly what AI can take off your team&apos;s plate.
            </p>

            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input className={inputClass} type="text" name="name" placeholder="Your name" required aria-label="Your name" />
                <input className={inputClass} type="email" name="email" placeholder="Work email" required aria-label="Work email" />
              </div>
              <input className={inputClass} type="text" name="company" placeholder="Company" aria-label="Company" />
              <textarea className={inputClass} name="message" rows={4} placeholder="What would you like to automate?" aria-label="Message" />
              <button
                type="submit"
                className="w-full rounded-lg bg-white px-8 py-3 font-medium text-black transition-colors hover:bg-gray-100"
              >
                Book my free audit
              </button>
              <p className="text-center text-xs text-gray-400">No commitment. We reply within one business day.</p>
              {sent && (
                <p className="text-center text-sm font-medium text-white">
                  ✓ Thanks — your request has been received. We&apos;ll be in touch shortly.
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
