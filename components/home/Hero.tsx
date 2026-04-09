'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCountUp } from '@/hooks/useCountUp'

const stats = [
  { value: 211, label: 'Google Reviews', suffix: '', prefix: '' },
  { value: 4.4, label: 'Star Rating', suffix: '★', prefix: '', decimals: 1 },
  { value: 2019, label: 'Est.', suffix: '', prefix: '' },
]

function HeroStat({
  value,
  label,
  suffix = '',
  prefix = '',
  decimals = 0,
  active,
}: {
  value: number
  label: string
  suffix?: string
  prefix?: string
  decimals?: number
  active: boolean
}) {
  const count = useCountUp(value, 2000, active, decimals)
  return (
    <div className="text-right border-r border-green-lt pr-4 last:border-r-0">
      <div className="font-heading font-extrabold text-2xl text-white leading-none">
        {prefix}{count}{suffix}
      </div>
      <div className="font-body text-xs text-white/50 uppercase tracking-wider mt-0.5">{label}</div>
    </div>
  )
}

export function Hero() {
  const [mounted, setMounted] = useState(false)
  const [statsActive, setStatsActive] = useState(false)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Staggered mount animation
    const t1 = setTimeout(() => setMounted(true), 100)
    const t2 = setTimeout(() => setStatsActive(true), 1800)

    // Parallax on scroll
    const onScroll = () => {
      if (bgRef.current) {
        const y = window.scrollY
        bgRef.current.style.transform = `translateY(${y * 0.4}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section className="relative h-screen min-h-[680px] overflow-hidden flex items-end pb-20">
      {/* Background image with parallax */}
      <div ref={bgRef} className="absolute inset-0 scale-110 will-change-transform">
        <Image
          src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Mitri Brothers roofing project"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* Gradient overlay — bottom heavy */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(to bottom, rgba(14,30,22,0.25) 0%, rgba(14,30,22,0.55) 40%, rgba(14,30,22,0.92) 100%)',
        }}
      />

      {/* Animated noise texture overlay */}
      <div className="absolute inset-0 z-10 opacity-[0.03] bg-noise pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 md:px-10">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div
            className="flex items-center gap-3 mb-5 transition-all duration-700"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateX(0)' : 'translateX(-30px)',
              transitionDelay: '200ms',
            }}
          >
            <span className="block w-8 h-0.5 bg-green-lt" />
            <span className="font-heading font-extrabold text-xs tracking-[0.25em] uppercase text-white/70">
              Allentown, PA · Est. 2019
            </span>
          </div>

          {/* H1 — split word animation */}
          <h1 className="font-heading font-extrabold uppercase leading-[0.9] mb-6">
            {['LEHIGH', 'VALLEY\'S'].map((word, wi) => (
              <div key={wi} className="overflow-hidden">
                <span
                  className="block text-[clamp(3.5rem,9vw,7rem)] text-white transition-all duration-700"
                  style={{
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'translateY(0)' : 'translateY(100%)',
                    transitionDelay: `${300 + wi * 120}ms`,
                  }}
                >
                  {word}
                </span>
              </div>
            ))}
            <div className="overflow-hidden">
              <span
                className="block text-[clamp(3.5rem,9vw,7rem)] text-green-lt transition-all duration-700"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'translateY(0)' : 'translateY(100%)',
                  transitionDelay: '540ms',
                }}
              >
                TRUSTED
              </span>
            </div>
            <div className="overflow-hidden">
              <span
                className="block text-[clamp(3.5rem,9vw,7rem)] text-green-lt transition-all duration-700"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'translateY(0)' : 'translateY(100%)',
                  transitionDelay: '660ms',
                }}
              >
                BUILDERS.
              </span>
            </div>
          </h1>

          {/* Subheading */}
          <p
            className="font-body font-medium text-lg md:text-xl text-white/70 max-w-xl mb-10 transition-all duration-700"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: '800ms',
            }}
          >
            Full-service general contracting, roofing, and renovation across the greater Lehigh Valley. One company. Every trade. Done right.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4 transition-all duration-700"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: '950ms',
            }}
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-white text-green hover:bg-off font-heading font-extrabold uppercase tracking-widest text-sm px-8 py-4 rounded-md transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10">Get a Free Estimate</span>
              <svg className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 border-2 border-white/60 hover:border-white text-white font-heading font-extrabold uppercase tracking-widest text-sm px-8 py-4 rounded-md transition-all duration-300 hover:bg-white/10"
            >
              View Our Work
            </Link>
          </div>
        </div>

        {/* Floating stats — bottom right */}
        <div
          className="absolute bottom-0 right-5 md:right-10 flex items-center gap-4 transition-all duration-1000"
          style={{
            opacity: statsActive ? 1 : 0,
            transform: statsActive ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          <div className="border-l-2 border-green-lt pl-4 flex items-center gap-6">
            <HeroStat value={4.4} label="Star Rating" suffix="★" decimals={1} active={statsActive} />
            <HeroStat value={211} label="Google Reviews" active={statsActive} />
            <div className="text-right">
              <div className="font-heading font-extrabold text-base text-white leading-none">A+</div>
              <div className="font-body text-xs text-white/50 uppercase tracking-wider mt-0.5">BBB Rating</div>
            </div>
            <div className="text-right hidden md:block">
              <div className="font-heading font-extrabold text-base text-white leading-none">GAF</div>
              <div className="font-body text-xs text-white/50 uppercase tracking-wider mt-0.5">Certified</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 transition-all duration-700"
        style={{ opacity: mounted ? 0.6 : 0, transitionDelay: '1400ms' }}
      >
        <div className="flex flex-col items-center gap-1">
          <span className="font-heading font-extrabold text-[10px] tracking-widest uppercase text-white/50">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  )
}
