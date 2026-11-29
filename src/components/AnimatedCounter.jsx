import { useEffect, useRef, useState } from 'react'

function AnimatedCounter({ value, suffix = '' }) {
  const elementRef = useRef(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const element = elementRef.current
    if (!element || !('IntersectionObserver' in window)) {
      setCount(value)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reducedMotion) {
        setCount(value)
        return
      }

      const duration = 1400
      const start = performance.now()
      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        setCount(Math.floor(value * (1 - (1 - progress) ** 3)))
        if (progress < 1) window.requestAnimationFrame(update)
      }
      window.requestAnimationFrame(update)
    }, { threshold: 0.4 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [value])

  return <span ref={elementRef}>{count.toLocaleString()}{suffix}</span>
}

export default AnimatedCounter
