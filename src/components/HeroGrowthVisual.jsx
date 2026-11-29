import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, BarChart3, MousePointerClick, Search, Share2 } from 'lucide-react'

function HeroGrowthVisual() {
  const reducedMotion = useReducedMotion()

  return (
    <div
      aria-label="Illustration of a digital marketing campaign dashboard with a growth chart"
      className="relative h-[300px] w-full overflow-hidden rounded-[24px] bg-gradient-to-br from-slate-950 via-[#171a38] to-[#39204f] shadow-2xl shadow-violet-950/20 sm:h-[380px] sm:rounded-[32px] lg:h-[480px] lg:rounded-[36px]"
      role="img"
    >
      <div aria-hidden="true" className="absolute -right-10 -top-20 h-60 w-60 rounded-full bg-violet-500/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-24 -left-12 h-64 w-64 rounded-full bg-orange-400/15 blur-3xl" />

      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
        className="absolute inset-[9%_5%] rounded-[20px] border border-white/15 bg-slate-950/75 p-3 shadow-2xl shadow-black/30 backdrop-blur-xl sm:inset-[9%_7%] sm:rounded-[26px] sm:p-5"
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex items-center gap-2 border-b border-white/10 pb-3 sm:pb-4">
          <span className="flex gap-1.5" aria-hidden="true">
            <i className="h-1.5 w-1.5 rounded-full bg-orange-400" />
            <i className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            <i className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="ml-1 text-[9px] font-semibold text-slate-300 sm:text-[10px]">Campaign Studio</span>
          <span className="ml-auto rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[7px] font-extrabold uppercase tracking-[0.14em] text-orange-200 sm:text-[8px]">
            Preview
          </span>
        </div>

        <div className="mt-3 grid grid-cols-[1.35fr_0.8fr] gap-2.5 sm:mt-4 sm:gap-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5 sm:rounded-2xl sm:p-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.13em] text-slate-400 sm:text-[9px]">Growth trajectory</p>
                <p className="mt-1 text-xs font-extrabold text-white sm:text-sm">One connected campaign</p>
              </div>
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-orange-400/15 text-orange-200 sm:h-8 sm:w-8">
                <BarChart3 aria-hidden="true" size={15} />
              </span>
            </div>
            <svg aria-hidden="true" className="mt-2 h-[78px] w-full overflow-visible sm:mt-3 sm:h-[112px]" preserveAspectRatio="none" viewBox="0 0 360 120">
              {[25, 55, 85, 115].map((y) => <line key={y} stroke="rgba(255,255,255,.09)" strokeDasharray="3 6" x1="0" x2="360" y1={y} y2={y} />)}
              <motion.path
                animate={reducedMotion ? undefined : { pathLength: 1 }}
                d="M4 104 C44 96 55 74 94 82 S146 91 177 63 S226 74 259 48 S314 47 356 16"
                fill="none"
                initial={reducedMotion ? false : { pathLength: 0 }}
                stroke="url(#hero-growth-line)"
                strokeLinecap="round"
                strokeWidth="4"
                transition={{ duration: 1.4, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id="hero-growth-line" x1="0" x2="1" y1="1" y2="0">
                  <stop offset="0%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#c4b5fd" />
                </linearGradient>
              </defs>
            </svg>
            <div className="mt-1 flex justify-between text-[7px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[8px]">
              <span>Discover</span><span>Engage</span><span>Grow</span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:gap-3">
            {[
              { label: 'Search', icon: Search, color: 'bg-violet-400/15 text-violet-200', width: 'w-4/5' },
              { label: 'Social', icon: Share2, color: 'bg-orange-400/15 text-orange-200', width: 'w-3/5' },
              { label: 'Paid media', icon: MousePointerClick, color: 'bg-emerald-400/15 text-emerald-200', width: 'w-2/3' },
            ].map(({ label, icon: Icon, color, width }) => (
              <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.05] p-2 sm:rounded-2xl sm:p-3" key={label}>
                <span className={`grid h-6 w-6 place-items-center rounded-lg ${color} sm:h-7 sm:w-7`}>
                  <Icon aria-hidden="true" size={13} />
                </span>
                <p className="mt-2 text-[8px] font-bold text-slate-200 sm:text-[9px]">{label}</p>
                <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-white/10">
                  <span className={`block h-full rounded-full bg-gradient-to-r from-orange-400 to-violet-400 ${width}`} />
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 sm:mt-4">
          <span className="text-[7px] font-extrabold uppercase tracking-[0.15em] text-slate-500 sm:text-[8px]">Connected touchpoints</span>
          {['Plan', 'Reach', 'Measure'].map((step, index) => (
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-[7px] font-bold text-slate-300 sm:text-[8px]" key={step}>
              <i className={`h-1 w-1 rounded-full ${index === 1 ? 'bg-orange-300' : 'bg-violet-300'}`} />
              {step}
            </span>
          ))}
          <ArrowUpRight aria-hidden="true" className="ml-auto text-orange-200" size={14} />
        </div>
      </motion.div>
    </div>
  )
}

export default HeroGrowthVisual
