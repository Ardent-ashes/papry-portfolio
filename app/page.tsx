import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Research from '@/components/sections/Research'
import Education from '@/components/sections/Education'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Experience from '@/components/sections/Experience'
import Achievements from '@/components/sections/Achievements'
import Personal from '@/components/sections/Personal'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <div className="section-divider" />
      <About />
      <div className="section-divider" />
      <Research />
      <div className="section-divider" />
      <Education />
      <div className="section-divider" />
      <Skills />
      <div className="section-divider" />
      <Projects />
      <div className="section-divider" />
      <Experience />
      <div className="section-divider" />
      <Achievements />
      <div className="section-divider" />
      <Personal />
      <div className="section-divider" />
      <Contact />
      <Footer />
    </>
  )
}
