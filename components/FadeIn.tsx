'use client'

import { useEffect, useRef, useState } from 'react'

interface FadeInProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export default function FadeIn({ children, delay = 0, className = '' }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Mark as mounted so we can start observing (avoids SSR/client mismatch)
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [mounted])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: !mounted || visible ? 1 : 0,
        transform: !mounted || visible ? 'translateY(0)' : 'translateY(24px)',
        transition: mounted ? `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s` : 'none',
      }}
    >
      {children}
    </div>
  )
}
