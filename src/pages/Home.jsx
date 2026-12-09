import Hero from '../components/Hero.jsx'
import Work from '../components/Work.jsx'
import Skills from '../components/Skills.jsx'
import Security from '../components/Security.jsx'
import Process from '../components/Process.jsx'
import Experience from '../components/Experience.jsx'
import About from '../components/About.jsx'
import Contact from '../components/Contact.jsx'

export default function Home() {
  return (
    <main>
      <Hero />
      <Work />
      <Skills />
      <Security />
      <Process />
      <Experience />
      <About />
      <Contact />
    </main>
  )
}
