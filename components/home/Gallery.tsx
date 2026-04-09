'use client'

import Image from 'next/image'
import Link from 'next/link'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { AnimateIn } from '@/components/ui/AnimateIn'

const photos = [
  { src: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?w=680&h=460&fit=crop', label: 'Kitchen Remodel', city: 'Allentown' },
  { src: 'https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?w=680&h=460&fit=crop', label: 'Roof Replacement', city: 'Bethlehem' },
  { src: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?w=680&h=460&fit=crop', label: 'Bathroom Renovation', city: 'Emmaus' },
  { src: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?w=680&h=460&fit=crop', label: 'Exterior Renovation', city: 'Nazareth' },
  { src: 'https://images.pexels.com/photos/8486944/pexels-photo-8486944.jpeg?w=680&h=460&fit=crop', label: 'HVAC Installation', city: 'Northampton' },
  { src: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?w=680&h=460&fit=crop', label: 'Home Addition', city: 'Center Valley' },
  { src: 'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?w=680&h=460&fit=crop', label: 'Basement Finishing', city: 'Allentown' },
  { src: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?w=680&h=460&fit=crop', label: 'Siding Replacement', city: 'Macungie' },
  { src: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?w=680&h=460&fit=crop', label: 'Electrical Service', city: 'Easton' },
  { src: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?w=680&h=460&fit=crop', label: 'Commercial Build-Out', city: 'Bethlehem' },
]

export function Gallery() {
  return (
    <section className="py-24 px-5 md:px-10 bg-dark">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <AnimateIn direction="left">
              <SectionEyebrow text="Our Work" light />
            </AnimateIn>
            <AnimateIn direction="up" delay={150}>
              <h2 className="font-heading font-extrabold text-4xl md:text-5xl uppercase leading-[0.95] text-white">
                RECENT<br />
                <span className="text-green-lt">PROJECTS.</span>
              </h2>
            </AnimateIn>
          </div>
          <AnimateIn direction="right" delay={200}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-white font-heading font-extrabold uppercase tracking-widest text-sm border border-white/20 hover:border-green-lt hover:text-green-lt px-6 py-3 rounded-md transition-all duration-300"
            >
              View All Work
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
              </svg>
            </Link>
          </AnimateIn>
        </div>

        {/* Horizontal scroll gallery */}
        <AnimateIn direction="up" delay={300}>
          <div
            className="flex gap-5 overflow-x-auto pb-4 -mx-5 px-5 md:-mx-10 md:px-10 scrollbar-hide scroll-smooth"
            style={{
              scrollSnapType: 'x mandatory',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {photos.map((photo, i) => (
              <div
                key={i}
                className="flex-shrink-0 relative rounded-xl overflow-hidden group cursor-pointer"
                style={{
                  width: '320px',
                  height: '220px',
                  scrollSnapAlign: 'start',
                }}
              >
                <Image
                  src={photo.src}
                  alt={`${photo.label} in ${photo.city}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="320px"
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(14,30,22,0.9) 0%, rgba(14,30,22,0.2) 50%, rgba(14,30,22,0) 100%)',
                  }}
                />
                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-heading font-extrabold text-sm uppercase tracking-wide text-white">
                    {photo.label}
                  </p>
                  <p className="font-body text-xs text-white/60 mt-0.5">{photo.city}</p>
                </div>
                {/* Hover indicator */}
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/0 group-hover:bg-white/20 border border-white/0 group-hover:border-white/30 flex items-center justify-center transition-all duration-300">
                  <svg className="w-3 h-3 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </AnimateIn>

        {/* Scroll hint */}
        <AnimateIn direction="up" delay={400}>
          <div className="flex items-center gap-3 mt-5 justify-center opacity-40">
            <div className="w-12 h-0.5 bg-white/30" />
            <span className="font-heading font-extrabold text-xs uppercase tracking-widest text-white/50">
              Scroll to explore
            </span>
            <div className="w-12 h-0.5 bg-white/30" />
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
