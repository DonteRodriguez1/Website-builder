import Link from 'next/link'
import Image from 'next/image'
import { services } from '@/lib/services'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Image
            src="/logo.png"
            alt="Mitri Brothers"
            width={160}
            height={48}
            className="h-10 w-auto object-contain mb-4 opacity-90"
          />
          <p className="font-body text-sm text-white/50 leading-relaxed mb-6">
            Lehigh Valley&apos;s trusted general contractors and roofing specialists since 2019.
            Women owned, OSHA certified, GAF certified.
          </p>
          <div className="flex items-center gap-4">
            {[
              {
                name: 'Facebook',
                href: '#',
                icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                ),
              },
              {
                name: 'Instagram',
                href: '#',
                icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                ),
              },
            ].map(({ name, href, icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-green-lt transition-all duration-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-white mb-4">
            Services
          </h4>
          <div className="flex flex-col gap-2">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="text-sm font-body text-white/50 hover:text-white transition-colors duration-200"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-white mb-4">
            Company
          </h4>
          <div className="flex flex-col gap-2">
            {[
              { label: 'About Us', href: '/about' },
              { label: 'Our Work', href: '/work' },
              { label: 'Reviews', href: '/reviews' },
              { label: 'Contact', href: '/contact' },
              { label: 'Free Estimate', href: '/contact' },
            ].map(({ label, href }) => (
              <Link
                key={href + label}
                href={href}
                className="text-sm font-body text-white/50 hover:text-white transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-extrabold text-xs tracking-widest uppercase text-white mb-4">
            Contact
          </h4>
          <div className="flex flex-col gap-3 mb-6">
            <a
              href="tel:6109053979"
              className="text-sm font-body text-white/50 hover:text-white transition-colors duration-200"
            >
              (610) 905-3979
            </a>
            <a
              href="mailto:info@mitribrothers.com"
              className="text-sm font-body text-white/50 hover:text-white transition-colors duration-200"
            >
              info@mitribrothers.com
            </a>
            <p className="text-sm font-body text-white/50">
              Allentown, PA<br />Serving Greater Lehigh Valley
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-green hover:bg-green-md text-white font-heading font-extrabold text-xs uppercase tracking-widest px-5 py-3 rounded-md transition-all duration-300"
          >
            Free Estimate →
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-5 md:px-10 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-body text-white/30">
          <p>&copy; {year} Mitri Brothers General Contractors &amp; Roofing. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>PA Contractor License</span>
            <span>·</span>
            <span>BBB Accredited A+</span>
            <span>·</span>
            <span>GAF Certified</span>
            <span>·</span>
            <span>OSHA Certified</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
