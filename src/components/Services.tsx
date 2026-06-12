import { Bot, Workflow, Target, Compass, BarChart3, ShieldCheck } from 'lucide-react'
import Reveal from './Reveal'

const SERVICES = [
  {
    icon: Bot,
    title: 'AI Agents',
    desc: 'Autonomous agents for sales, support, and operations that complete tasks end-to-end, 24/7 — not just suggest them.',
  },
  {
    icon: Workflow,
    title: 'Workflow Automation',
    desc: 'From lead capture to invoicing — we automate the repetitive work across 200+ tools, with AI that handles exceptions.',
  },
  {
    icon: Target,
    title: 'Hyper-Personalization',
    desc: 'Every email, page, and recommendation adapts in real time to each customer’s behavior and intent.',
  },
  {
    icon: Compass,
    title: 'AI Strategy & Advisory',
    desc: 'From audit to rollout — we map where AI moves the needle for your business and build the roadmap to get there.',
  },
  {
    icon: BarChart3,
    title: 'Predictive Analytics',
    desc: 'Forecast demand, churn, and revenue with models trained on your own data — and let automations act on them.',
  },
  {
    icon: ShieldCheck,
    title: 'Integration & Security',
    desc: 'SOC 2-aligned controls, encryption end-to-end, role-based access, and full audit trails for every AI action.',
  },
]

export default function Services() {
  return (
    <section id="services" className="px-6 py-24 md:px-12 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-gray-400">Services</p>
          <h2 className="mb-14 max-w-3xl text-3xl font-normal md:text-5xl" style={{ letterSpacing: '-0.03em' }}>
            Everything you need to run your business on AI.
          </h2>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 120}>
              <article className="liquid-glass group h-full rounded-xl border border-white/10 p-8 transition-colors hover:border-white/30">
                <s.icon className="mb-6 h-7 w-7 text-white" strokeWidth={1.5} />
                <h3 className="mb-3 text-lg font-medium">{s.title}</h3>
                <p className="text-sm leading-relaxed text-gray-300">{s.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
