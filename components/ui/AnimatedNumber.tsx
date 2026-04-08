'use client'
import { useEffect, useState } from 'react'

interface AnimatedNumberProps {
  value: number
  className?: string
  prefix?: string
  suffix?: string
  duration?: number
}

export default function AnimatedNumber({ value, className, prefix = '', suffix = '', duration = 1000 }: AnimatedNumberProps) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (value === 0) { setDisplay(0); return }
    const steps = 60
    const increment = value / steps
    let current = 0
    const interval = duration / steps
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setDisplay(value)
        clearInterval(timer)
      } else {
        setDisplay(Math.floor(current))
      }
    }, interval)
    return () => clearInterval(timer)
  }, [value, duration])

  return (
    <span className={className}>
      {prefix}{display.toLocaleString()}{suffix}
    </span>
  )
}
