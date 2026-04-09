import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { services, getServiceBySlug } from '@/lib/services'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { CtaBand } from '@/components/home/CtaBand'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug(params.slug)
  if (!service) return {}
  return {
    title: service.name,
    description: service.longDescription,
  }
}

export default function ServicePage({ params }: Props) {
  const service = getServiceBySlug(params.slug)
  if (!service) notFound()

  const related = services.filter((s) => s.slug !== service.slug && s.category === service.category).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative bg-dark py-28 px-5 md:px-10 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={service.photo}
            alt={service.name}
            fill
            className="object-cover opacity-30"
            sizes="100vw"
            priority
          />
        </div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(14,30,22,0.95) 40%, rgba(14,30,22,0.6) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto">
          <AnimateIn direction="left">
            <div className="mb-4">
              <Link
                href="/"
                className="text-white/40 hover:text-white font-body text-sm transition-colors duration-200 inline-flex items-center gap-2"
              >
                ← All Services
              </Link>
            </div>
            <SectionEyebrow text={service.category} light />
          </AnimateIn>
          <AnimateIn direction="up" delay={150}>
            <h1 className="font-heading font-extrabold text-5xl md:text-7xl uppercase leading-[0.9] text-white mb-4 max-w-2xl">
              <span className="text-4xl">{service.icon}</span><br />
              {service.name}
            </h1>
          </AnimateIn>
          <AnimateIn direction="up" delay={280}>
            <p className="font-body font-medium text-lg text-white/70 max-w-xl leading-relaxed mb-8">
              {service.longDescription}
            </p>
          </AnimateIn>
          <AnimateIn direction="up" delay={380}>
            <div className="flex flex-wrap gap-2 mb-8">
              {service.tags.map((tag) => (
                <span key={tag} className="font-heading font-extrabold text-xs uppercase tracking-widest text-green-lt border border-green-lt/30 px-3 py-1.5 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </AnimateIn>
          <AnimateIn direction="up" delay={450}>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-white text-green hover:bg-off font-heading font-extrabold uppercase tracking-widest text-sm px-8 py-4 rounded-md transition-all duration-300"
              >
                Get a Free Estimate
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
                </svg>
              </Link>
              <a
                href="tel:6109053979"
                className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white text-white font-heading font-extrabold uppercase tracking-widest text-sm px-8 py-4 rounded-md transition-all duration-300 hover:bg-white/10"
              >
                (610) 905-3979
              </a>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-5 md:px-10 bg-off">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <AnimateIn direction="left">
              <SectionEyebrow text="What We Offer" />
              <h2 className="font-heading font-extrabold text-4xl md:text-5xl uppercase leading-[0.95] text-dark mb-8">
                SERVICE<br />
                <span className="text-green">HIGHLIGHTS.</span>
              </h2>
            </AnimateIn>
            <div className="flex flex-col gap-3">
              {service.features.map((feature, i) => (
                <AnimateIn key={i} direction="left" delay={i * 80}>
                  <div className="flex items-start gap-4 bg-white border border-green/10 rounded-xl p-4 hover:shadow-md hover:shadow-green/5 transition-all duration-300">
                    <div className="w-7 h-7 rounded-full bg-green/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-green" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <p className="font-body font-medium text-sm text-dark/80 leading-relaxed">{feature}</p>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>

          <AnimateIn direction="right" delay={200}>
            <div className="relative rounded-xl overflow-hidden">
              <Image
                src={service.photo}
                alt={service.name}
                width={700}
                height={500}
                className="object-cover w-full rounded-xl"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-dark/90 to-transparent">
                <div className="grid grid-cols-3 gap-4">
                  {['Licensed & Insured', 'GAF Certified', '1-Year Warranty'].map((badge) => (
                    <div key={badge} className="text-center">
                      <div className="font-heading font-extrabold text-xs uppercase tracking-wider text-white/80">{badge}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Related services */}
      {related.length > 0 && (
        <section className="py-24 px-5 md:px-10 bg-dark">
          <div className="max-w-7xl mx-auto">
            <AnimateIn direction="up" className="mb-12">
              <SectionEyebrow text="Related Services" light />
              <h2 className="font-heading font-extrabold text-4xl uppercase text-white">ALSO CONSIDER</h2>
            </AnimateIn>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((s, i) => (
                <AnimateIn key={s.slug} direction="up" delay={i * 100}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group relative rounded-xl overflow-hidden aspect-video block"
                  >
                    <Image
                      src={s.photo}
                      alt={s.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(14,30,22,0.9) 0%, rgba(14,30,22,0.1) 100%)' }} />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="font-heading font-extrabold text-base uppercase text-white">{s.name}</p>
                      <p className="font-body text-xs text-white/50 mt-1 group-hover:text-white/80 transition-colors">Learn more →</p>
                    </div>
                  </Link>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
