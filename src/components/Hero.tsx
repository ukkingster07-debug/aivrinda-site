import FadeIn from './FadeIn'
import AnimatedHeading from './AnimatedHeading'

// self-hosted so the site doesn't depend on a third-party CDN URL
const VIDEO_URL = '/hero-bg.mp4'

export default function Hero() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Video background — raw, no overlay */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="relative z-10 flex min-h-screen flex-col px-6 pt-6 md:px-12 lg:px-16">
        {/* Navbar */}
        <header className="liquid-glass flex items-center justify-between rounded-xl px-4 py-2">
          <a href="#top" className="text-2xl font-semibold tracking-tight">AIVRINDA</a>

          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#services" className="transition-colors hover:text-gray-300">Services</a>
            <a href="#process" className="transition-colors hover:text-gray-300">Process</a>
            <a href="#pricing" className="transition-colors hover:text-gray-300">Pricing</a>
            <a href="#contact" className="transition-colors hover:text-gray-300">Contact</a>
          </nav>

          <a
            href="#contact"
            className="rounded-lg bg-white px-6 py-2 text-sm font-medium text-black transition-colors hover:bg-gray-100"
          >
            Start a Chat
          </a>
        </header>

        {/* Hero content — pushed to the bottom */}
        <div className="flex flex-1 flex-col justify-end pb-12 lg:grid lg:grid-cols-2 lg:items-end lg:pb-16">
          {/* Left column */}
          <div>
            <AnimatedHeading
              text={'Automating tomorrow\nwith intelligent action.'}
              className="mb-4 text-4xl font-normal md:text-5xl lg:text-6xl xl:text-7xl"
            />

            <FadeIn delay={800} duration={1000}>
              <p className="mb-5 text-base text-gray-300 md:text-lg">
                AiVrinda is an AI automation agency. We build AI agents, personalization
                engines, and workflows that run your business around the clock.
              </p>
            </FadeIn>

            <FadeIn delay={1200} duration={1000}>
              <div className="flex flex-wrap gap-4">
                <a href="#contact" className="rounded-lg bg-white px-8 py-3 font-medium text-black">
                  Start a Chat
                </a>
                <a
                  href="#services"
                  className="liquid-glass rounded-lg border border-white/20 px-8 py-3 font-medium text-white transition-colors hover:bg-white hover:text-black"
                >
                  Explore Services
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Right column — tag */}
          <FadeIn delay={1400} duration={1000} className="mt-8 flex items-end justify-start lg:mt-0 lg:justify-end">
            <div className="liquid-glass rounded-xl border border-white/20 px-6 py-3">
              <span className="text-lg font-light md:text-xl lg:text-2xl">
                Automation. AI Agents. Personalization.
              </span>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  )
}
