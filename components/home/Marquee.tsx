import Image from 'next/image'

const items = [
  { type: 'image' as const, src: '/certs/osha.webp', alt: 'OSHA Certified', width: 80, height: 38 },
  { type: 'text' as const, content: '🔒 Licensed & Insured' },
  { type: 'image' as const, src: '/certs/wbe.webp', alt: 'Women Business Enterprise', width: 90, height: 38 },
  { type: 'text' as const, content: '🎖 Veteran Discount' },
  { type: 'image' as const, src: '/certs/certs-strip.png', alt: 'GAF · MS Society · Easton SD', width: 200, height: 38 },
  { type: 'text' as const, content: '🕐 24/7 Emergency Service' },
  { type: 'bbb' as const },
  { type: 'text' as const, content: '⭐ 1-Year Workmanship Warranty' },
  { type: 'text' as const, content: '✅ BBB Accredited A+' },
  { type: 'text' as const, content: '🏠 GAF Certified Contractor' },
]

type MarqueeItem = typeof items[number]

function Item({ item }: { item: MarqueeItem }) {
  if (item.type === 'image') {
    return (
      <div className="flex-shrink-0 flex items-center justify-center px-8 opacity-60 hover:opacity-100 transition-opacity duration-300">
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          className="object-contain brightness-0 invert"
          style={{ height: '38px', width: 'auto' }}
        />
      </div>
    )
  }
  if (item.type === 'bbb') {
    return (
      <div className="flex-shrink-0 flex items-center justify-center px-8 opacity-60 hover:opacity-100 transition-opacity duration-300">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://seal-dc-easternpa.bbb.org/seals/darkgray-seal-187-130-bbb-236065072.png"
          alt="BBB Accredited Business"
          className="brightness-0 invert"
          style={{ height: '38px', width: 'auto' }}
        />
      </div>
    )
  }
  return (
    <div className="flex-shrink-0 flex items-center justify-center px-8">
      <span className="font-heading font-extrabold text-sm uppercase tracking-widest text-white/50 whitespace-nowrap hover:text-white transition-colors duration-300">
        {item.content}
      </span>
    </div>
  )
}

function Divider() {
  return <div className="flex-shrink-0 w-px h-6 bg-white/10 self-center" />
}

export function Marquee() {
  return (
    <section className="bg-dark border-y border-white/5 py-5 overflow-hidden">
      <div
        className="flex items-center group"
        style={{ width: 'max-content' }}
      >
        {/* Two copies for seamless loop */}
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex items-center animate-marquee group-hover:[animation-play-state:paused]"
            aria-hidden={copy === 1}
          >
            {items.map((item, i) => (
              <div key={i} className="flex items-center">
                <Item item={item} />
                <Divider />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
