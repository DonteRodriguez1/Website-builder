import type { Metadata } from 'next'
import Image from 'next/image'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { AnimateIn } from '@/components/ui/AnimateIn'
import { CtaBand } from '@/components/home/CtaBand'

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'Browse the project gallery of Mitri Brothers — roofing, renovations, commercial build-outs, and more across the Greater Lehigh Valley.',
}

const photos = [
  { src: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?w=800&h=600&fit=crop', label: 'Kitchen Remodel', city: 'Allentown', category: 'residential' },
  { src: 'https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?w=800&h=600&fit=crop', label: 'Roof Replacement', city: 'Bethlehem', category: 'residential' },
  { src: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?w=800&h=600&fit=crop', label: 'Bathroom Renovation', city: 'Emmaus', category: 'residential' },
  { src: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?w=800&h=600&fit=crop', label: 'Exterior Renovation', city: 'Nazareth', category: 'residential' },
  { src: 'https://images.pexels.com/photos/8486944/pexels-photo-8486944.jpeg?w=800&h=600&fit=crop', label: 'HVAC Installation', city: 'Northampton', category: 'specialty' },
  { src: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?w=800&h=600&fit=crop', label: 'Home Addition', city: 'Center Valley', category: 'residential' },
  { src: 'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?w=800&h=600&fit=crop', label: 'Basement Finishing', city: 'Allentown', category: 'residential' },
  { src: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?w=800&h=600&fit=crop', label: 'Siding Replacement', city: 'Macungie', category: 'residential' },
  { src: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?w=800&h=600&fit=crop', label: 'Electrical Service', city: 'Easton', category: 'specialty' },
  { src: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?w=800&h=600&fit=crop', label: 'Commercial Build-Out', city: 'Bethlehem', category: 'commercial' },
  { src: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?w=800&h=600&fit=crop', label: 'Roofing Project', city: 'Allentown', category: 'residential' },
  { src: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?w=800&h=600&fit=crop', label: 'Home Exterior', city: 'Coopersburg', category: 'residential' },
]

export default function WorkPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-dark py-24 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <AnimateIn direction="left">
            <SectionEyebrow text="Our Portfolio" light />
          </AnimateIn>
          <AnimateIn direction="up" delay={150}>
            <h1 className="font-heading font-extrabold text-5xl md:text-7xl uppercase leading-[0.9] text-white mb-6">
              OUR WORK<br />
              <span className="text-green-lt">SPEAKS FOR ITSELF.</span>
            </h1>
          </AnimateIn>
          <AnimateIn direction="up" delay={280}>
            <p className="font-body font-medium text-lg text-white/60 max-w-xl">
              Browse recent projects from across the Greater Lehigh Valley — roofing, renovations, commercial construction, and more.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 px-5 md:px-10 bg-dark border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {photos.map((photo, i) => (
              <AnimateIn key={i} direction="up" delay={(i % 3) * 100}>
                <div className="group relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer">
                  <Image
                    src={photo.src}
                    alt={`${photo.label} in ${photo.city}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background: 'linear-gradient(to top, rgba(14,30,22,0.9) 0%, rgba(14,30,22,0.1) 60%, rgba(14,30,22,0) 100%)',
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="font-heading font-extrabold text-base uppercase tracking-wide text-white">
                      {photo.label}
                    </p>
                    <p className="font-body text-xs text-white/60 mt-0.5">{photo.city}, PA</p>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="font-heading font-extrabold text-xs uppercase tracking-wider text-white/70 bg-white/10 backdrop-blur-sm border border-white/20 px-2 py-1 rounded-full capitalize">
                      {photo.category}
                    </span>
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
