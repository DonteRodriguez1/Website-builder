import type { Metadata } from 'next'
import { reviews } from '@/lib/reviews'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { CtaBand } from '@/components/home/CtaBand'

export const metadata: Metadata = {
  title: 'Reviews',
  description:
    'Read real reviews from Mitri Brothers clients across the Lehigh Valley. 4.4 stars, 211 Google reviews, BBB A+ accredited.',
}

function Stars({ count, size = 'md' }: { count: number; size?: 'sm' | 'md' | 'lg' }) {
  const s = size === 'lg' ? 'w-6 h-6' : size === 'sm' ? 'w-3.5 h-3.5' : 'w-5 h-5'
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`${s} ${i < count ? 'text-amber-400' : 'text-white/20'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

export default function ReviewsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-dark py-24 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <AnimateIn direction="left">
            <SectionEyebrow text="Client Reviews" light />
          </AnimateIn>
          <AnimateIn direction="up" delay={150}>
            <h1 className="font-heading font-extrabold text-5xl md:text-7xl uppercase leading-[0.9] text-white mb-6">
              WHAT LEHIGH<br />
              <span className="text-green-lt">VALLEY SAYS.</span>
            </h1>
          </AnimateIn>

          {/* Stats row */}
          <AnimateIn direction="up" delay={300}>
            <div className="flex flex-wrap gap-8 mt-8">
              {[
                { v: '4.4', label: 'Average Rating', sub: 'out of 5 stars' },
                { v: '211', label: 'Google Reviews', sub: 'verified reviews' },
                { v: 'A+', label: 'BBB Rating', sub: 'accredited business' },
                { v: '100%', label: 'Licensed', sub: 'PA contractor' },
              ].map(({ v, label, sub }) => (
                <div key={label} className="border-l-2 border-green-lt pl-4">
                  <div className="font-heading font-extrabold text-3xl text-white">{v}</div>
                  <div className="font-heading font-extrabold text-xs uppercase tracking-widest text-green-lt">{label}</div>
                  <div className="font-body text-xs text-white/40 mt-0.5">{sub}</div>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Average rating bar */}
      <section className="bg-green py-10 px-5 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="font-heading font-extrabold text-6xl text-white">4.4</div>
              <Stars count={4} size="lg" />
              <div className="font-body text-xs text-white/60 mt-1">211 reviews</div>
            </div>
            <div className="flex flex-col gap-1.5">
              {[
                { stars: 5, pct: 68 },
                { stars: 4, pct: 22 },
                { stars: 3, pct: 6 },
                { stars: 2, pct: 2 },
                { stars: 1, pct: 2 },
              ].map(({ stars, pct }) => (
                <div key={stars} className="flex items-center gap-3">
                  <span className="font-body text-xs text-white/60 w-4">{stars}</span>
                  <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                  <div className="w-32 h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="font-body text-xs text-white/50">{pct}%</span>
                </div>
              ))}
            </div>
          </div>
          <a
            href="https://www.google.com/search?q=Mitri+Brothers+General+Contractors+Roofing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-green font-heading font-extrabold uppercase tracking-widest text-sm px-8 py-4 rounded-md hover:bg-off transition-all duration-300"
          >
            Write a Review →
          </a>
        </div>
      </section>

      {/* Review cards */}
      <section className="py-24 px-5 md:px-10 bg-dark">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <AnimateIn key={review.id} direction="up" delay={(i % 3) * 100}>
                <div className="flex flex-col h-full bg-white/4 border border-white/8 rounded-xl p-6 hover:bg-white/6 hover:border-white/15 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <Stars count={review.rating} />
                    <span className="font-heading font-extrabold text-xs uppercase tracking-widest text-green-lt/60">
                      {review.source === 'google' ? 'Google' : 'Facebook'}
                    </span>
                  </div>
                  <p className="font-body font-medium text-sm text-white/70 leading-relaxed flex-1 mb-6">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/8">
                    <div>
                      <div className="font-heading font-extrabold text-sm uppercase tracking-wide text-white">
                        {review.name}
                      </div>
                      <div className="font-body text-xs text-white/40 mt-0.5">{review.city}</div>
                    </div>
                    <div className="text-right">
                      {review.service && (
                        <div className="font-heading font-extrabold text-xs text-green-lt/70 uppercase tracking-wider">
                          {review.service}
                        </div>
                      )}
                      <div className="font-body text-xs text-white/30 mt-0.5">{review.date}</div>
                    </div>
                  </div>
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
