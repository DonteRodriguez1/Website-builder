import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { AnimateIn } from '@/components/ui/AnimateIn'

const brands = [
  'Andersen Windows',
  'GAF',
  'Kohler',
  'Carrier',
  'Honeywell',
  'CertainTeed',
  'Moen',
]

export function Brands() {
  return (
    <section className="py-16 px-5 md:px-10 bg-white border-b border-green/10">
      <div className="max-w-7xl mx-auto">
        <AnimateIn direction="up" className="text-center mb-10">
          <SectionEyebrow text="Trusted Partners" className="justify-center" />
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl uppercase leading-tight text-dark">
            BRANDS WE TRUST
          </h2>
        </AnimateIn>

        <AnimateIn direction="up" delay={200}>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {brands.map((brand) => (
              <div
                key={brand}
                className="group cursor-default"
              >
                <span className="font-heading font-extrabold text-lg md:text-xl uppercase tracking-widest text-gray/40 group-hover:text-green transition-colors duration-300">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  )
}
