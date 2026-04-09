import { Hero } from '@/components/home/Hero'
import { Marquee } from '@/components/home/Marquee'
import { About } from '@/components/home/About'
import { Services } from '@/components/home/Services'
import { Gallery } from '@/components/home/Gallery'
import { Areas } from '@/components/home/Areas'
import { Brands } from '@/components/home/Brands'
import { Reviews } from '@/components/home/Reviews'
import { CtaBand } from '@/components/home/CtaBand'
import { ContactForm } from '@/components/home/ContactForm'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Gallery />
      <Areas />
      <Brands />
      <Reviews />
      <CtaBand />
      <ContactForm />
    </>
  )
}
