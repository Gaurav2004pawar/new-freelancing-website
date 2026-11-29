import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    quote: 'Digvijay Media helped us plan a consistent advertising presence across outdoor and digital channels.',
    role: 'Brand partner',
  },
  {
    quote: 'A clear media plan, dependable execution and responsive support made our campaign easier to manage.',
    role: 'Business partner',
  },
  {
    quote: 'Their team understands local media opportunities and helps place the brand where it can be seen.',
    role: 'Campaign partner',
  },
]

function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = useReducedMotion()
  const current = testimonials[activeIndex]

  function showPrevious() {
    setActiveIndex((index) => (index + testimonials.length - 1) % testimonials.length)
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % testimonials.length)
  }

  return (
    <div className="mx-auto mt-10 max-w-3xl rounded-[26px] border border-orange-100 bg-white p-7 text-center shadow-sm sm:p-10">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-100 to-orange-100 text-violet-700">
        <Quote aria-hidden="true" size={21} />
      </div>
      <span className="mt-5 inline-flex rounded-full bg-slate-50 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
        Sample testimonial
      </span>
      <div aria-live="polite" className="mt-4 min-h-36">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, x: -18 }}
            initial={reducedMotion ? false : { opacity: 0, x: 18 }}
            key={current.quote}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <blockquote className="text-lg font-semibold leading-8 text-slate-800 sm:text-xl">
              “{current.quote}”
            </blockquote>
            <p className="mt-5 text-sm font-extrabold text-slate-950">{current.role}</p>
            <p className="mt-1 text-xs text-slate-500">Replace with an approved customer quote</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex items-center justify-center gap-5">
        <button
          aria-label="Previous testimonial"
          className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-700 transition hover:border-violet-500 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
          onClick={showPrevious}
          type="button"
        >
          <ChevronLeft aria-hidden="true" size={18} />
        </button>
        <div aria-label={`Testimonial ${activeIndex + 1} of ${testimonials.length}`} className="flex items-center gap-2">
          {testimonials.map((item, index) => (
            <button
              aria-current={activeIndex === index ? 'true' : undefined}
              aria-label={`Show testimonial ${index + 1}`}
              className={`h-2 rounded-full transition-all ${activeIndex === index ? 'w-7 bg-violet-600' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
              key={item.role}
              onClick={() => setActiveIndex(index)}
              type="button"
            />
          ))}
        </div>
        <button
          aria-label="Next testimonial"
          className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-700 transition hover:border-violet-500 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
          onClick={showNext}
          type="button"
        >
          <ChevronRight aria-hidden="true" size={18} />
        </button>
      </div>
    </div>
  )
}

export default TestimonialCarousel
