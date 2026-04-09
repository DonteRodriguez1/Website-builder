import type { Metadata } from 'next'
import { ContactForm } from '@/components/home/ContactForm'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { AnimateIn } from '@/components/ui/AnimateIn'

export const metadata: Metadata = {
  title: 'Contact & Free Estimate',
  description:
    'Contact Mitri Brothers General Contractors & Roofing for a free project estimate. Call (610) 905-3979 or fill out our online form. Serving Allentown, Bethlehem, and the Greater Lehigh Valley.',
}

export default function ContactPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-dark py-24 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <AnimateIn direction="left">
            <SectionEyebrow text="Contact Us" light />
          </AnimateIn>
          <AnimateIn direction="up" delay={150}>
            <h1 className="font-heading font-extrabold text-5xl md:text-7xl uppercase leading-[0.9] text-white mb-6">
              START YOUR<br />
              <span className="text-green-lt">PROJECT TODAY.</span>
            </h1>
          </AnimateIn>
          <AnimateIn direction="up" delay={280}>
            <p className="font-body font-medium text-lg text-white/60 max-w-xl">
              Fill out the form below for a free estimate. We respond within one business day. Prefer to call? Reach us directly at{' '}
              <a href="tel:6109053979" className="text-green-lt hover:text-white transition-colors duration-200 font-bold">
                (610) 905-3979
              </a>
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Form section */}
      <ContactForm />

      {/* Map embed placeholder */}
      <section className="bg-dark py-10 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <AnimateIn direction="up">
            <div className="rounded-xl overflow-hidden border border-white/10 h-64 md:h-80 bg-white/5 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-3">📍</div>
                <p className="font-heading font-extrabold text-sm uppercase tracking-widest text-white/40">
                  Allentown, PA · Serving Greater Lehigh Valley
                </p>
                <a
                  href="https://maps.google.com/?q=Allentown,PA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block font-heading font-extrabold text-xs uppercase tracking-widest text-green-lt hover:text-white transition-colors duration-200"
                >
                  View on Google Maps →
                </a>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
