import Reveal from './Reveal'

const PLANS = [
  {
    name: 'Starter',
    price: '$49',
    per: '/month',
    desc: 'For small teams getting started with AI automation.',
    features: ['2 AI agents', '5,000 automated actions / mo', 'Website personalization', '25+ integrations', 'Email support'],
    featured: false,
    cta: 'Start free trial',
  },
  {
    name: 'Growth',
    price: '$199',
    per: '/month',
    desc: 'For growing businesses ready to automate at scale.',
    features: ['10 AI agents', '50,000 automated actions / mo', 'Full personalization engine', '200+ integrations & API access', 'Predictive analytics', 'Priority support'],
    featured: true,
    cta: 'Start free trial',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    per: '',
    desc: 'For organizations that need end-to-end AI operations.',
    features: ['Unlimited AI agents', 'Unlimited actions', 'Custom model training', 'SSO, audit logs & SLAs', 'Dedicated success manager'],
    featured: false,
    cta: 'Talk to us',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="px-6 py-24 md:px-12 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-gray-400">Pricing</p>
          <h2 className="mb-14 max-w-3xl text-3xl font-normal md:text-5xl" style={{ letterSpacing: '-0.03em' }}>
            Plans that scale with you.
          </h2>
        </Reveal>

        <div className="grid items-stretch gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 120} className="h-full">
              {/* badge lives on this wrapper — liquid-glass clips overflow */}
              <div className="relative h-full">
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1 text-xs font-medium text-black">
                    Most popular
                  </span>
                )}
                <div
                  className={`flex h-full flex-col rounded-xl border p-8 transition-colors ${
                    p.featured
                      ? 'liquid-glass border-white/40'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                <h3 className="mb-2 text-lg font-medium">{p.name}</h3>
                <p className="mb-6 min-h-[2.6em] text-sm text-gray-300">{p.desc}</p>
                <div className="mb-7 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold" style={{ letterSpacing: '-0.03em' }}>{p.price}</span>
                  <span className="text-sm text-gray-400">{p.per}</span>
                </div>
                <ul className="mb-8 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-gray-300">
                      <span className="mt-[7px] h-1 w-3 flex-shrink-0 rounded-full bg-white/60" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`w-full rounded-lg px-6 py-3 text-center text-sm font-medium transition-colors ${
                    p.featured
                      ? 'bg-white text-black hover:bg-gray-100'
                      : 'liquid-glass border border-white/20 text-white hover:bg-white hover:text-black'
                  }`}
                >
                  {p.cta}
                </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
