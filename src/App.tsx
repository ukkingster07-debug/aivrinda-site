import Hero from './components/Hero'
import Services from './components/Services'
import Process from './components/Process'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div id="top" className="bg-black text-white">
      <Hero />
      <Services />
      <Process />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
