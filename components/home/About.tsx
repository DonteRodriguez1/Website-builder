'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'

const badges = [
  'Women Owned',
  'BBB A+',
  'GAF Certified',
  'OSHA Certified',
  'Veteran Discount',
  'Est. 2019',
]

export function About() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
      {/* Left — image */}
      <div className="relative min-h-[400px] lg:min-h-[600px] overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&fit=crop"
          alt="Completed home exterior by Mitri Brothers"
          fill
          className="object-cover transition-transform duration-700 hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        {/* Dark gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(14,30,22,0.6) 0%, rgba(14,30,22,0.2) 100%)',
          }}
        />

        {/* Floating credential card */}
        <AnimateIn direction="scale" delay={400} className="absolute bottom-8 left-8 right-8 md:right-auto md:w-72">
          <div className="bg-dark/90 backdrop-blur-sm border border-white/10 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-green flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </div>
              <div>
                <div className="font-heading font-extrabold text-sm uppercase tracking-wider text-white">GAF Certified</div>
                <div className="font-body text-xs text-white/50">Weather Stopper Contractor</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['BBB A+', 'OSHA', 'Women Owned', 'Licensed & Insured'].map((b) => (
                <span key={b} className="text-xs font-body text-white/60 bg-white/5 rounded px-2 py-1 text-center">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </AnimateIn>
      </div>

      {/* Right — content */}
      <div className="bg-off px-8 md:px-14 py-16 md:py-24 flex flex-col justify-center">
        <AnimateIn direction="left" delay={100}>
          <SectionEyebrow text="About Mitri Brothers" />
        </AnimateIn>

        <AnimateIn direction="up" delay={200}>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl uppercase leading-[0.95] text-dark mb-6">
            Family-Built.<br />
            <span className="text-green">Lehigh Valley</span><br />
            Proud.
          </h2>
        </AnimateIn>

        <AnimateIn direction="up" delay={320}>
          <blockquote className="border-l-4 border-green pl-5 mb-6">
            <p className="font-body font-medium text-lg text-dark/80 italic leading-relaxed">
              &ldquo;We treat every home and business like it&apos;s our own — because your satisfaction is our reputation.&rdquo;
            </p>
          </blockquote>
        </AnimateIn>

        <AnimateIn direction="up" delay={440}>
          <p className="font-body font-medium text-base text-gray leading-relaxed mb-8">
            Founded in 2019 and proudly women-owned, Mitri Brothers General Contractors & Roofing has built its reputation one project at a time across the Greater Lehigh Valley. From roof replacements in Bethlehem to full kitchen renovations in Allentown, our team shows up every day committed to quality, transparency, and workmanship that lasts.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={520}>
          <p className="font-body font-medium text-base text-gray leading-relaxed mb-8">
            We&apos;re proud to offer a Veteran Discount as a thank-you to those who served. Every project comes with a 1-Year Workmanship Warranty and 24/7 emergency availability.
          </p>
        </AnimateIn>

        {/* Badges */}
        <AnimateIn direction="up" delay={600}>
          <div className="flex flex-wrap gap-2 mb-10">
            {badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 bg-white border border-green/20 text-green font-heading font-extrabold text-xs uppercase tracking-widest px-3 py-1.5 rounded-md"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green" />
                {badge}
              </span>
            ))}
          </div>
        </AnimateIn>

        <AnimateIn direction="up" delay={700}>
          <Link
            href="/about"
            className="group inline-flex items-center gap-3 bg-green hover:bg-green-md text-white font-heading font-extrabold uppercase tracking-widest text-sm px-8 py-4 rounded-md transition-all duration-300 self-start"
          >
            Work With Us
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
            </svg>
          </Link>
        </AnimateIn>
      </div>
    </section>
  )
}
