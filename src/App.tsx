
import { MotionConfig } from 'motion/react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Services from './sections/Services'
import Contact from './sections/Contact'

function App() {
  return (
    <MotionConfig reducedMotion="user">

      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Services />
        <Contact />
      </main>

      <Footer />

    </MotionConfig>
  )
}

export default App
