import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Services from '@/components/Services'
import About from '@/components/About'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <Services />
      <About />
      <CTA />
      <Footer />
    </main>
  )
}