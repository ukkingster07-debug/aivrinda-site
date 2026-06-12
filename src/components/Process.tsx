import Reveal from './Reveal'

const STEPS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We audit your workflows, tools, and data to find where AI delivers the highest return.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'We architect your agents and automations — mapped to your stack, approved by your team.',
  },
  {
    num: '03',
    title: 'Deploy',
    desc: 'Live in days, not months. We integrate, test, and launch without disrupting operations.',
  },
  {
    num: '04',
    title: 'Scale',
    desc: 'The system learns from every interaction. We monitor, optimize, and expand what works.',
  },
]

export default function Process() {
  return (
    <section id="process" className="px-6 py-24 md:px-12 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-gray-400">Process</p>
          <h2 className="mb-14 max-w-3xl text-3xl font-normal md:text-5xl" style={{ letterSpacing: '-0.03em' }}>
            From first call to full autopilot.
          </h2>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.num} delay={i * 120}>
              <div className="h-full rounded-xl border border-white/10 p-8 transition-colors hover:border-white/30">
                <span className="mb-6 block text-sm font-medium text-gray-500">{s.num}</span>
                <h3 className="mb-3 text-lg font-medium">{s.title}</h3>
                <p className="text-sm leading-relaxed text-gray-300">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
