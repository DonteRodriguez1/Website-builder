import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { AnimateIn } from '@/components/ui/AnimateIn'

const cities = [
  'Allentown', 'Bethlehem', 'Easton', 'Nazareth', 'Northampton',
  'Macungie', 'Emmaus', 'Fogelsville', 'Hellertown', 'Center Valley',
  'Coopersburg', 'Wescosville', 'Breiningsville', 'Orefield', 'Trexlertown',
]

// Simple SVG map placeholder representing Lehigh Valley area
function LehighValleyMap() {
  return (
    <div className="relative w-full h-full min-h-[400px] flex items-center justify-center p-8">
      <svg viewBox="0 0 400 300" className="w-full max-w-md opacity-90" fill="none">
        {/* PA state outline simplified */}
        <path
          d="M30 80 L380 60 L390 240 L20 250 Z"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          fill="rgba(255,255,255,0.02)"
        />

        {/* County outlines */}
        <path
          d="M50 100 L200 90 L210 200 L45 210 Z"
          stroke="rgba(46,96,71,0.4)"
          strokeWidth="1.5"
          fill="rgba(46,96,71,0.08)"
        />
        <path
          d="M200 90 L350 85 L355 210 L210 200 Z"
          stroke="rgba(46,96,71,0.4)"
          strokeWidth="1.5"
          fill="rgba(46,96,71,0.05)"
        />

        {/* City dots */}
        {[
          { x: 120, y: 145, label: 'Allentown', main: true },
          { x: 200, y: 160, label: 'Bethlehem' },
          { x: 285, y: 155, label: 'Easton' },
          { x: 240, y: 110, label: 'Nazareth' },
          { x: 145, y: 110, label: 'Northampton' },
          { x: 90, y: 185, label: 'Macungie' },
          { x: 155, y: 190, label: 'Emmaus' },
          { x: 65, y: 130, label: 'Fogelsville' },
          { x: 230, y: 195, label: 'Hellertown' },
        ].map(({ x, y, label, main }) => (
          <g key={label}>
            {main && (
              <>
                <circle cx={x} cy={y} r={18} fill="rgba(28,61,46,0.15)" />
                <circle cx={x} cy={y} r={12} fill="rgba(28,61,46,0.25)" />
              </>
            )}
            <circle
              cx={x}
              cy={y}
              r={main ? 5 : 3}
              fill={main ? '#2E6047' : 'rgba(46,96,71,0.7)'}
            />
            {main && (
              <text
                x={x + 8}
                y={y - 8}
                fill="white"
                fontSize="9"
                fontWeight="800"
                fontFamily="sans-serif"
                letterSpacing="1"
              >
                ALLENTOWN
              </text>
            )}
          </g>
        ))}

        {/* Road lines */}
        <line x1="50" y1="150" x2="350" y2="148" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
        <line x1="120" y1="90" x2="125" y2="220" stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" />
        <line x1="200" y1="85" x2="205" y2="215" stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" />
      </svg>

      {/* 15+ Cities served card */}
      <div className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center">
        <div className="font-heading font-extrabold text-3xl text-white">15+</div>
        <div className="font-body text-xs text-white/60 uppercase tracking-wider mt-0.5">Cities Served</div>
      </div>

      {/* PA marker */}
      <div className="absolute top-8 left-8">
        <span className="font-heading font-extrabold text-xs tracking-widest uppercase text-white/30">
          Pennsylvania
        </span>
      </div>
    </div>
  )
}

export function Areas() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[560px]">
      {/* Left — city list */}
      <div className="bg-off px-8 md:px-14 py-16 md:py-24">
        <AnimateIn direction="left">
          <SectionEyebrow text="Service Area" />
        </AnimateIn>

        <AnimateIn direction="up" delay={150}>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl uppercase leading-[0.95] text-dark mb-4">
            PROUD TO SERVE<br />
            <span className="text-green">LEHIGH VALLEY.</span>
          </h2>
        </AnimateIn>

        <AnimateIn direction="up" delay={250}>
          <p className="font-body font-medium text-base text-gray leading-relaxed mb-8">
            Based in Allentown and serving the entire Greater Lehigh Valley region. No travel fees within our service area.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={350}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-0">
            {cities.map((city, i) => (
              <div
                key={city}
                className="flex items-center gap-2.5 py-2.5 border-b border-dark/8 last:border-0"
                style={{
                  transitionDelay: `${350 + i * 40}ms`,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green flex-shrink-0" />
                <span className="font-body font-medium text-sm text-dark/70">{city}</span>
              </div>
            ))}
          </div>
        </AnimateIn>
      </div>

      {/* Right — map */}
      <div className="bg-green relative overflow-hidden">
        <AnimateIn direction="scale" delay={200} className="h-full">
          <LehighValleyMap />
        </AnimateIn>
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full border border-white/5 pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full border border-white/5 pointer-events-none" />
      </div>
    </section>
  )
}
