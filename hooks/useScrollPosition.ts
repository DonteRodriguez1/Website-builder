'use client'

import { useEffect, useState } from 'react'

export function useScrollPosition(): number {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return scrollY
}

export function useScrolled(threshold = 10): boolean {
  const scrollY = useScrollPosition()
  return scrollY > threshold
}
