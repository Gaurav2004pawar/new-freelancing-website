import { motion, useReducedMotion } from 'framer-motion'

function ImageReveal({ alt, className = '', imageClassName = '', src }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={reducedMotion ? false : { clipPath: 'inset(0 0 100% 0 round 28px)', scale: 0.985 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      viewport={{ amount: 0.2, once: true }}
      whileInView={reducedMotion ? undefined : { clipPath: 'inset(0 0 0% 0 round 28px)', scale: 1 }}
    >
      <motion.img
        alt={alt}
        className={`h-full w-full object-cover ${imageClassName}`}
        initial={reducedMotion ? false : { scale: 1.12 }}
        src={src}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        whileInView={reducedMotion ? undefined : { scale: 1 }}
        viewport={{ amount: 0.2, once: true }}
      />
    </motion.div>
  )
}

export default ImageReveal
