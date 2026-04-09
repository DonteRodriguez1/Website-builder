interface SectionEyebrowProps {
  text: string
  light?: boolean
  className?: string
}

export function SectionEyebrow({ text, light, className = '' }: SectionEyebrowProps) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${className}`}>
      <span
        className={`block w-8 h-0.5 ${light ? 'bg-green-lt' : 'bg-green'}`}
      />
      <span
        className={`font-heading font-extrabold text-xs tracking-[0.2em] uppercase ${
          light ? 'text-green-lt' : 'text-green'
        }`}
      >
        {text}
      </span>
    </div>
  )
}
