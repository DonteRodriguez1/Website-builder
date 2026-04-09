import { reviews } from '@/lib/reviews'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { AnimateIn } from '@/components/ui/AnimateIn'

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? 'text-amber-400' : 'text-white/20'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

export function Reviews() {
  const featured = reviews.slice(0, 3)

  return (
    <section className="py-24 px-5 md:px-10 bg-dark">
      <div className="max-w-7xl mx-auto">
        {/* Header with stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
          <div>
            <AnimateIn direction="left">
              <SectionEyebrow text="Client Reviews" light />
            </AnimateIn>
            <AnimateIn direction="up" delay={150}>
              <h2 className="font-heading font-extrabold text-4xl md:text-5xl uppercase leading-[0.95] text-white">
                LEHIGH VALLEY<br />
                <span className="text-green-lt">TRUSTS MITRI.</span>
              </h2>
            </AnimateIn>
          </div>

          <AnimateIn direction="right" delay={200} className="flex flex-col justify-end">
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: '4.4★', sub: '211 Google Reviews' },
                { value: 'A+', sub: 'BBB Rating' },
                { value: '100%', sub: 'Licensed & Insured' },
              ].map(({ value, sub }) => (
                <div key={sub} className="text-center border-r border-white/10 last:border-r-0 pr-4 last:pr-0">
                  <div className="font-heading font-extrabold text-2xl md:text-3xl text-green-lt">{value}</div>
                  <div className="font-body text-xs text-white/40 mt-1 uppercase tracking-wide">{sub}</div>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {featured.map((review, i) => (
            <AnimateIn key={review.id} direction="up" delay={i * 120}>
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
                    <div className="font-heading font-extrabold text-xs text-green-lt/70 uppercase tracking-wider">
                      {review.service}
                    </div>
                    <div className="font-body text-xs text-white/30 mt-0.5">{review.date}</div>
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn direction="up" delay={400} className="text-center">
          <a
            href="/reviews"
            className="inline-flex items-center gap-2 text-green-lt font-heading font-extrabold uppercase tracking-widest text-sm border border-green-lt/30 hover:border-green-lt px-8 py-3 rounded-md transition-all duration-300"
          >
            Read All Reviews →
          </a>
        </AnimateIn>
      </div>
    </section>
  )
}
