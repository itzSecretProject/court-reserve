import { MotionConfig } from 'motion/react'
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import About from '@/sections/About/About'
import Coaches from '@/sections/Coaches/Coaches'
import Events from '@/sections/Events/Events'
import Facts from '@/sections/Facts/Facts'
import Hero from '@/sections/Hero/Hero'
import Highlights from '@/sections/Highlights/Highlights'
import JoinCta from '@/sections/JoinCta/JoinCta'
import Services from '@/sections/Services/Services'
import Testimonials from '@/sections/Testimonials/Testimonials'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Facts />
        <Services />
        <Coaches />
        <Events />
        <Testimonials />
        <JoinCta />
      </main>
      <Footer />
    </MotionConfig>
  )
}
