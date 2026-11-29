
import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiArrowUpRight, FiCheckCircle } from 'react-icons/fi'

function EnquiryForm() {
  const [whatsappReady, setWhatsappReady] = useState(false)
  const reducedMotion = useReducedMotion()

  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const name = formData.get('name')
    const email = formData.get('email')
    const company = formData.get('company') || 'Not provided'
    const message = formData.get('message')

    const whatsappMessage = `
Hello Digvijay Media Team!

I would like to send an enquiry.

Name: ${name}
Email: ${email}
Company: ${company}

Message:
${message}

Thank you!
    `.trim()

    // Your WhatsApp number with country code
    const phoneNumber = '918446807929'

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')

    setWhatsappReady(true)
  }

  return (
    <form
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={handleSubmit}
    >
      <label className="text-xs font-bold text-slate-700">
        Your name
        <input
          name="name"
          placeholder="Name"
          autoComplete="name"
          required
          className="mt-2 block w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-normal text-slate-900 outline-none focus:border-orange-400"
        />
      </label>

      <label className="text-xs font-bold text-slate-700">
        Work email
        <input
          name="email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          required
          className="mt-2 block w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-normal text-slate-900 outline-none focus:border-orange-400"
        />
      </label>

      <label className="text-xs font-bold text-slate-700 sm:col-span-2">
        Company (optional)
        <input
          name="company"
          placeholder="Your company"
          className="mt-2 block w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-normal text-slate-900 outline-none focus:border-orange-400"
        />
      </label>

      <label className="text-xs font-bold text-slate-700 sm:col-span-2">
        How can we help?
        <textarea
          name="message"
          placeholder="Tell us what you have in mind..."
          required
          className="mt-2 block min-h-32 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-normal text-slate-900 outline-none focus:border-orange-400"
        />
      </label>

      <div className="sm:col-span-2">
        <motion.button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-violet-700 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-700/15 transition-colors hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
          whileHover={reducedMotion ? undefined : { y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          Send an enquiry
          <FiArrowUpRight />
        </motion.button>

        <AnimatePresence>
          {whatsappReady && (
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              aria-live="polite"
              className="mt-3 flex items-center gap-2 text-xs text-slate-600"
              exit={{ opacity: 0, y: -4 }}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              key="whatsapp-success"
              transition={{ duration: 0.25 }}
            >
              <FiCheckCircle className="text-emerald-600" />
              WhatsApp opened! Review your enquiry and tap Send.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}

export default EnquiryForm
