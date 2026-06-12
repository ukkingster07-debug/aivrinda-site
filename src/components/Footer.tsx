export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12 md:px-12 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <span className="text-xl font-semibold tracking-tight">AIVRINDA</span>
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
          <a href="#services" className="transition-colors hover:text-white">Services</a>
          <a href="#process" className="transition-colors hover:text-white">Process</a>
          <a href="#pricing" className="transition-colors hover:text-white">Pricing</a>
          <a href="mailto:hello@aivrinda.com" className="transition-colors hover:text-white">hello@aivrinda.com</a>
        </nav>
        <p className="text-sm text-gray-500">© {new Date().getFullYear()} AiVrinda</p>
      </div>
    </footer>
  )
}
