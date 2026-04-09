'use client'

import { useEffect, useRef, useState } from 'react'

export function useCountUp(
  target: number,
  duration = 2000,
  active = false,
  decimals = 0
): string {
  const [count, setCount] = useState(0)
  const startTime = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (!active) return

    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)

    const animate = (ts: number) => {
      if (!startTime.current) startTime.current = ts
      const elapsed = ts - startTime.current
      const progress = Math.min(elapsed / duration, 1)
      setCount(easeOutQuart(progress) * target)
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      }
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      startTime.current = null
    }
  }, [active, target, duration])

  return count.toFixed(decimals)
}
