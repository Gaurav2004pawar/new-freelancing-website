import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

function CustomCursor() {
  const reducedMotion = useReducedMotion()
  const [hasFinePointer, setHasFinePointer] = useState(() => window.matchMedia('(pointer: fine)').matches)
  const [hovered, setHovered] = useState(false)
  const enabled = hasFinePointer && !reducedMotion
  const pointerX = useMotionValue(-40)
  const pointerY = useMotionValue(-40)
  const x = useSpring(pointerX, { damping: 24, stiffness: 320, mass: 0.4 })
  const y = useSpring(pointerY, { damping: 24, stiffness: 320, mass: 0.4 })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)')
    function updatePointerCapability(event) {
      setHasFinePointer(event.matches)
    }

    mediaQuery.addEventListener('change', updatePointerCapability)
    return () => mediaQuery.removeEventListener('change', updatePointerCapability)
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    document.documentElement.classList.add('has-custom-cursor')

    function handlePointerMove(event) {
      pointerX.set(event.clientX - 10)
      pointerY.set(event.clientY - 10)

      const target = event.target instanceof Element
        ? event.target.closest('a, button, input, textarea, select, [role="button"]')
        : null
      setHovered(Boolean(target))
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [enabled, pointerX, pointerY])

  return (
    <motion.div
      animate={{ opacity: enabled ? 1 : 0, scale: hovered ? 1.8 : 1 }}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-5 w-5 rounded-full border border-white bg-slate-950/20 mix-blend-difference md:block"
      style={{ x, y }}
      transition={{ opacity: { duration: 0.15 }, scale: { duration: 0.2, ease: 'easeOut' } }}
    />
  )
}

export default CustomCursor
