import { useRef } from 'react'
import { useScrollChoreography, useSmoothScroll } from './lib/motion'
import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'
import Statement from './components/sections/Statement'
import Protection from './components/sections/Protection'
import Services from './components/sections/Services'
import Gallery from './components/sections/Gallery'
import Process from './components/sections/Process'
import About from './components/sections/About'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'

export default function App() {
  const main = useRef(null)
  useSmoothScroll()
  useScrollChoreography(main)

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-white px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" ref={main}>
        <Hero />
        <Statement />
        <Protection />
        <Services />
        <Gallery />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
