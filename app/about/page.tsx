import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { CtaBand } from '@/components/home/CtaBand'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Mitri Brothers General Contractors & Roofing — a women-owned, family-built contractor serving the Greater Lehigh Valley since 2019.',
}

const certifications = [
  { name: 'GAF Certified Weather Stopper', detail: 'Roofing Contractor' },
  { name: 'BBB Accredited', detail: 'A+ Rating' },
  { name: 'OSHA Certified', detail: 'Safety Trained' },
  { name: 'WBENC Certified', detail: 'Women Business Enterprise' },
  { name: 'Andersen Windows', detail: 'Authorized Dealer' },
  { name: 'Fully Licensed', detail: 'PA Contractor License' },
]

const values = [
  {
    icon: '🏠',
    title: 'Family First',
    body: 'Every project is treated as if it were our own home — because your trust is everything.',
  },
  {
    icon: '⭐',
    title: 'Quality Obsessed',
    body: '1-Year Workmanship Warranty on every project. We don\'t cut corners — ever.',
  },
  {
    icon: '🤝',
    title: 'Transparent',
    body: 'Clear pricing, honest timelines, and open communication from start to finish.',
  },
  {
    icon: '🎖',
    title: 'Community Focused',
    body: 'Proud partners of the National MS Society, Easton Area School District, and offering Veteran Discounts.',
  },
]

const faqs = [
  {
    q: 'How quickly can you start my project?',
    a: 'Most projects can begin within 2–4 weeks of signed agreement. Emergency roofing services are available 24/7 with same-day response.',
  },
  {
    q: 'Are you licensed and insured in Pennsylvania?',
    a: 'Yes — fully licensed and insured in Pennsylvania. We carry general liability, workers\' comp, and contractor bonds.',
  },
  {
    q: 'Do you offer financing?',
    a: 'We work with several financing partners. Contact us during your free estimate and we\'ll discuss options that fit your budget.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We serve the entire Greater Lehigh Valley including Allentown, Bethlehem, Easton, Nazareth, Northampton, Macungie, Emmaus, and 15+ surrounding communities.',
  },
  {
    q: 'Do you offer a warranty?',
    a: 'Every project includes a 1-Year Workmanship Warranty. Additionally, many of our material partners (like GAF) offer extended manufacturer warranties.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-dark py-28 px-5 md:px-10 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=1920&h=600&fit=crop"
            alt="About Mitri Brothers"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(14,30,22,0.95) 40%, rgba(14,30,22,0.6) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto">
          <AnimateIn direction="left">
            <SectionEyebrow text="Our Story" light />
          </AnimateIn>
          <AnimateIn direction="up" delay={150}>
            <h1 className="font-heading font-extrabold text-5xl md:text-7xl uppercase leading-[0.9] text-white mb-6 max-w-2xl">
              BUILT ON<br />
              <span className="text-green-lt">TRUST &amp;<br />CRAFT.</span>
            </h1>
          </AnimateIn>
          <AnimateIn direction="up" delay={300}>
            <p className="font-body font-medium text-lg text-white/70 max-w-xl leading-relaxed">
              Founded in 2019, Mitri Brothers is a women-owned general contracting and roofing company serving the Greater Lehigh Valley with pride, precision, and personal commitment.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Story section */}
      <section className="py-24 px-5 md:px-10 bg-off">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimateIn direction="left">
            <div className="relative">
              <Image
                src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800&h=700&fit=crop"
                alt="Mitri Brothers team at work"
                width={800}
                height={700}
                className="rounded-xl object-cover w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-green rounded-xl flex flex-col items-center justify-center text-white z-10">
                <span className="font-heading font-extrabold text-5xl">5+</span>
                <span className="font-body text-sm text-white/70 text-center mt-1">Years of Excellence</span>
              </div>
            </div>
          </AnimateIn>

          <div>
            <AnimateIn direction="right" delay={150}>
              <SectionEyebrow text="Our History" />
              <h2 className="font-heading font-extrabold text-4xl md:text-5xl uppercase leading-[0.95] text-dark mb-6">
                EST. 2019 IN<br />
                <span className="text-green">ALLENTOWN, PA.</span>
              </h2>
            </AnimateIn>
            <AnimateIn direction="up" delay={250}>
              <p className="font-body font-medium text-base text-gray leading-relaxed mb-5">
                Mitri Brothers was founded on a simple principle: do quality work, treat people right, and stand behind everything you build. From day one, our women-owned leadership has set the standard for integrity and craftsmanship across the Lehigh Valley.
              </p>
              <p className="font-body font-medium text-base text-gray leading-relaxed mb-5">
                What started as a roofing operation quickly expanded to cover every major trade — renovations, electrical, plumbing, HVAC, commercial build-outs, and more. Today, we&apos;re a full-service general contracting company trusted by hundreds of homeowners and businesses throughout the region.
              </p>
              <p className="font-body font-medium text-base text-gray leading-relaxed mb-8">
                We&apos;re proud partners of the National MS Society and the Easton Area School District, and we honor those who&apos;ve served with our Veteran Discount program.
              </p>
            </AnimateIn>
            <AnimateIn direction="up" delay={400}>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-green hover:bg-green-md text-white font-heading font-extrabold uppercase tracking-widest text-sm px-8 py-4 rounded-md transition-all duration-300"
              >
                Get a Free Estimate
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
                </svg>
              </Link>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-5 md:px-10 bg-dark">
        <div className="max-w-7xl mx-auto">
          <AnimateIn direction="up" className="text-center mb-14">
            <SectionEyebrow text="Our Values" light className="justify-center" />
            <h2 className="font-heading font-extrabold text-4xl md:text-5xl uppercase leading-tight text-white">
              WHAT DRIVES US
            </h2>
          </AnimateIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <AnimateIn key={v.title} direction="up" delay={i * 100}>
                <div className="bg-white/4 border border-white/8 rounded-xl p-6 hover:bg-white/6 hover:border-green/20 transition-all duration-300">
                  <div className="text-3xl mb-4">{v.icon}</div>
                  <h3 className="font-heading font-extrabold text-lg uppercase text-white mb-2">{v.title}</h3>
                  <p className="font-body text-sm text-white/60 leading-relaxed">{v.body}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 px-5 md:px-10 bg-off">
        <div className="max-w-7xl mx-auto">
          <AnimateIn direction="up" className="text-center mb-14">
            <SectionEyebrow text="Certifications" className="justify-center" />
            <h2 className="font-heading font-extrabold text-4xl md:text-5xl uppercase leading-tight text-dark">
              CREDENTIALS &amp; CERTS
            </h2>
          </AnimateIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {certifications.map((cert, i) => (
              <AnimateIn key={cert.name} direction="up" delay={i * 80}>
                <div className="bg-white border border-green/10 rounded-xl p-6 flex items-center gap-4 hover:shadow-lg hover:shadow-green/5 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-green/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-green" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-heading font-extrabold text-sm uppercase tracking-wide text-dark">{cert.name}</div>
                    <div className="font-body text-xs text-gray mt-0.5">{cert.detail}</div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-5 md:px-10 bg-dark">
        <div className="max-w-3xl mx-auto">
          <AnimateIn direction="up" className="text-center mb-14">
            <SectionEyebrow text="FAQ" light className="justify-center" />
            <h2 className="font-heading font-extrabold text-4xl uppercase text-white">
              COMMON QUESTIONS
            </h2>
          </AnimateIn>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <AnimateIn key={i} direction="up" delay={i * 80}>
                <div className="bg-white/4 border border-white/8 rounded-xl p-6">
                  <h3 className="font-heading font-extrabold text-base uppercase tracking-wide text-white mb-3">{faq.q}</h3>
                  <p className="font-body text-sm text-white/60 leading-relaxed">{faq.a}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
