import Link from 'next/link'
import { ComponentPropsWithoutRef } from 'react'

type ButtonVariant = 'solid' | 'outline' | 'white' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  external?: boolean
  className?: string
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  magnetic?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  solid:
    'bg-green text-white border-2 border-green hover:bg-green-md hover:border-green-md',
  outline:
    'bg-transparent text-green border-2 border-green hover:bg-green hover:text-white',
  white:
    'bg-white text-green border-2 border-white hover:bg-off hover:border-off',
  ghost:
    'bg-transparent text-white border-2 border-white/50 hover:border-white hover:bg-white/10',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-5 py-2 text-sm',
  md: 'px-7 py-3 text-sm',
  lg: 'px-9 py-4 text-base',
}

export function Button({
  variant = 'solid',
  size = 'md',
  href,
  external,
  className = '',
  children,
  onClick,
  type = 'button',
  disabled,
}: ButtonProps) {
  const base =
    'inline-flex items-center gap-2 font-heading font-extrabold uppercase tracking-widest rounded-md transition-all duration-300 ease-in-out relative overflow-hidden group cursor-pointer'
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <span
        className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"
        style={{
          background:
            variant === 'solid'
              ? 'rgba(255,255,255,0.06)'
              : variant === 'white'
              ? 'rgba(28,61,46,0.05)'
              : 'rgba(255,255,255,0.08)',
        }}
      />
    </>
  )

  if (href) {
    return external ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {inner}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${classes} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {inner}
    </button>
  )
}
