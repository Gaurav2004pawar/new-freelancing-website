import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

function IntroLoader() {
  const [visible, setVisible] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !visible) return undefined

    const timer = window.setTimeout(() => setVisible(false), 850)
    return () => window.clearTimeout(timer)
  }, [reducedMotion, visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[#fbf8f2]"
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeInOut' } }}
          initial={{ opacity: 1 }}
          role="status"
          aria-label="Loading DigVijay Media"
        >
          <div className="flex flex-col items-center">
            <motion.img
              alt=""
              animate={reducedMotion ? undefined : { scale: [0.94, 1, 0.98], rotate: [0, 1.5, 0] }}
              className="h-28 w-28 rounded-full object-contain sm:h-36 sm:w-36"
              src="/digvijay-media-logo.jpeg"
              transition={{ duration: 1.1, ease: 'easeInOut' }}
            />
            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">Ideas in motion</p>
            <div className="mt-6 h-1 w-32 overflow-hidden rounded-full bg-slate-200">
              <motion.span
                animate={{ width: '100%' }}
                className="block h-full rounded-full bg-gradient-to-r from-violet-600 to-orange-400"
                initial={{ width: '0%' }}
                transition={{ duration: 0.75, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default IntroLoader
