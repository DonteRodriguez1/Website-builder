'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useScrolled } from '@/hooks/useScrollPosition'
import { services } from '@/lib/services'

const residentialServices = services.filter((s) => s.category === 'residential')
const commercialServices = services.filter((s) => s.category === 'commercial')
const specialtyServices = services.filter((s) => s.category === 'specialty')

export function Nav() {
  const scrolled = useScrolled(10)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [workOpen, setWorkOpen] = useState(false)

  return (
    <nav
      className={`sticky top-0 z-50 bg-dark transition-all duration-300 ${
        scrolled ? 'shadow-lg shadow-black/30 border-b border-white/5' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 relative z-10">
          <Image
            src="/logo.png"
            alt="Mitri Brothers General Contractors & Roofing"
            width={160}
            height={48}
            className="h-10 md:h-12 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          <NavLink href="/">Home</NavLink>

          {/* Work mega dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setWorkOpen(true)}
            onMouseLeave={() => setWorkOpen(false)}
          >
            <button className="flex items-center gap-1 font-heading font-extrabold text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors duration-200 py-2">
              Work
              <svg
                className={`w-3 h-3 transition-transform duration-200 ${workOpen ? 'rotate-180' : ''}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
            </button>

            {/* Mega dropdown */}
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[600px] bg-dark border border-white/10 rounded-xl shadow-2xl shadow-black/50 p-6 grid grid-cols-3 gap-6 transition-all duration-200 ${
                workOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              {[
                { label: 'Residential', items: residentialServices },
                { label: 'Commercial', items: commercialServices },
                { label: 'Specialty Trades', items: specialtyServices },
              ].map(({ label, items }) => (
                <div key={label}>
                  <p className="font-heading font-extrabold text-xs tracking-widest uppercase text-green-lt mb-3 pb-2 border-b border-white/10">
                    {label}
                  </p>
                  <div className="flex flex-col gap-1">
                    {items.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        onClick={() => setWorkOpen(false)}
                        className="flex items-center gap-2 text-white/60 hover:text-white text-sm font-body font-medium py-1 px-2 rounded-md hover:bg-white/5 transition-all duration-150"
                      >
                        <span className="text-base">{s.icon}</span>
                        {s.shortName}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <NavLink href="/about">About Us</NavLink>
          <NavLink href="/work">Gallery</NavLink>
          <NavLink href="/reviews">Reviews</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </div>

        {/* CTA */}
        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-green hover:bg-green-md text-white font-heading font-extrabold text-sm uppercase tracking-widest px-6 py-3 rounded-md transition-all duration-300 group"
          >
            Free Estimate
            <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-white p-2 rounded-md hover:bg-white/10 transition-colors"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden bg-dark border-t border-white/10 overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[80vh] overflow-y-auto' : 'max-h-0'
        }`}
      >
        <div className="px-5 py-6 flex flex-col gap-1">
          {[
            { label: 'Home', href: '/' },
            { label: 'About Us', href: '/about' },
            { label: 'Gallery', href: '/work' },
            { label: 'Reviews', href: '/reviews' },
            { label: 'Contact', href: '/contact' },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="font-heading font-extrabold text-sm uppercase tracking-widest text-white/80 hover:text-white py-3 border-b border-white/5 transition-colors duration-200"
            >
              {label}
            </Link>
          ))}

          <p className="font-heading font-extrabold text-xs tracking-widest uppercase text-green-lt mt-4 mb-2">
            Services
          </p>
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 text-white/60 hover:text-white text-sm font-body font-medium py-2"
            >
              <span>{s.icon}</span>
              {s.name}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-green text-white font-heading font-extrabold text-sm uppercase tracking-widest px-6 py-4 rounded-md"
          >
            Free Estimate →
          </Link>
        </div>
      </div>
    </nav>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="font-heading font-extrabold text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors duration-200 relative group py-2"
    >
      {children}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-lt group-hover:w-full transition-all duration-300" />
    </Link>
  )
}
