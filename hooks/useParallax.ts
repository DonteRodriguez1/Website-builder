'use client'

import { useEffect, useRef } from 'react'

export function useParallax<T extends HTMLElement>(speed = 0.3) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (!el) return
          const rect = el.getBoundingClientRect()
          const centerY = rect.top + rect.height / 2
          const viewCenter = window.innerHeight / 2
          const offset = (centerY - viewCenter) * speed
          el.style.transform = `translateY(${offset}px)`
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [speed])

  return ref
}
