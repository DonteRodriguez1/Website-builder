import Link from 'next/link'
import { AnimateIn } from '@/components/ui/AnimateIn'

export function CtaBand() {
  return (
    <section className="relative bg-green py-24 px-5 md:px-10 overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border border-white/5 pointer-events-none" />
      <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full border border-white/8 pointer-events-none" />
      <div className="absolute top-1/2 -translate-y-1/2 right-1/4 w-32 h-32 rounded-full bg-white/3 pointer-events-none animate-float" />
      <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full border border-white/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          {/* Left */}
          <div>
            <AnimateIn direction="left">
              <div className="flex items-center gap-2 mb-3">
                <span className="block w-6 h-0.5 bg-white/40" />
                <span className="font-heading font-extrabold text-xs tracking-[0.2em] uppercase text-white/60">
                  Ready to Build?
                </span>
              </div>
            </AnimateIn>
            <AnimateIn direction="up" delay={150}>
              <h2 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl uppercase leading-[0.9] text-white max-w-lg">
                YOUR PROJECT STARTS WITH A FREE ESTIMATE.
              </h2>
            </AnimateIn>
          </div>

          {/* Right — buttons */}
          <AnimateIn direction="right" delay={200}>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-white hover:bg-off text-green font-heading font-extrabold uppercase tracking-widest text-sm px-8 py-4 rounded-md transition-all duration-300"
              >
                Request Free Estimate
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
                </svg>
              </Link>
              <a
                href="tel:6109053979"
                className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white text-white font-heading font-extrabold uppercase tracking-widest text-sm px-8 py-4 rounded-md transition-all duration-300 hover:bg-white/10"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                </svg>
                (610) 905-3979
              </a>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  )
}
