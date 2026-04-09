'use client'

import { useInView } from '@/hooks/useInView'
import { CSSProperties, ReactNode } from 'react'

type Direction = 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade'

interface AnimateInProps {
  children: ReactNode
  direction?: Direction
  delay?: number
  duration?: number
  className?: string
  style?: CSSProperties
  as?: keyof JSX.IntrinsicElements
  threshold?: number
}

const getInitialTransform = (direction: Direction): string => {
  switch (direction) {
    case 'up': return 'translateY(50px)'
    case 'down': return 'translateY(-50px)'
    case 'left': return 'translateX(-60px)'
    case 'right': return 'translateX(60px)'
    case 'scale': return 'scale(0.88)'
    case 'fade': return 'none'
    default: return 'translateY(50px)'
  }
}

export function AnimateIn({
  children,
  direction = 'up',
  delay = 0,
  duration = 800,
  className = '',
  style = {},
  as: Tag = 'div',
  threshold = 0.15,
}: AnimateInProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold })

  const animStyle: CSSProperties = {
    opacity: inView ? 1 : 0,
    transform: inView ? 'none' : getInitialTransform(direction),
    transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
    ...style,
  }

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={className} style={animStyle}>
      {children}
    </Tag>
  )
}
