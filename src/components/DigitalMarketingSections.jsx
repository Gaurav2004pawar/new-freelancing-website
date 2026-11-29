import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  Code2,
  FileText,
  Mail,
  Megaphone,
  Monitor,
  MousePointerClick,
  Palette,
  Search,
  Share2,
  Target,
  Video,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedCounter from './AnimatedCounter.jsx'
import Reveal from './Reveal.jsx'
import SectionTitle from './SectionTitle.jsx'

const digitalServices = [
  { title: 'SEO Optimization', description: 'Improve your visibility in search with useful content and a clear technical foundation.', icon: Search },
  { title: 'Social Media Marketing', description: 'Build a consistent social presence with content planned around your audience.', icon: Share2 },
  { title: 'Google Ads / PPC', description: 'Reach high-intent searchers with focused paid campaigns and ongoing optimization.', icon: MousePointerClick },
  { title: 'Meta Ads', description: 'Create targeted campaigns across Facebook and Instagram to support your goals.', icon: Megaphone },
  { title: 'Website Design & Development', description: 'Give visitors a fast, clear and responsive experience from first click to enquiry.', icon: Code2 },
  { title: 'Branding & Graphic Design', description: 'Bring your brand to life with consistent visual systems and campaign creative.', icon: Palette },
  { title: 'Content Marketing', description: 'Publish helpful, on-brand content that earns attention and builds trust over time.', icon: FileText },
  { title: 'Video Editing & Reels', description: 'Turn your ideas into polished short-form video for social and campaign use.', icon: Video },
  { title: 'Lead Generation', description: 'Connect campaign activity to clear calls to action and qualified enquiries.', icon: Target },
  { title: 'Email Marketing', description: 'Keep your audience informed with useful, well-timed email communication.', icon: Mail },
]

const faqs = [
  {
    question: 'Can I combine digital campaigns with outdoor advertising?',
    answer: 'Yes. Your plan can bring together digital channels and the outdoor, mobile, screen or print formats already offered by Digvijay Media.',
  },
  {
    question: 'Which digital marketing services can I enquire about?',
    answer: 'You can ask about SEO, social media, Google Ads, Meta Ads, website design, branding, content, video, lead generation and email marketing.',
  },
  {
    question: 'Do you work with businesses outside Pune?',
    answer: 'Digvijay Media plans advertising across Maharashtra. Share your target markets and locations so the team can discuss suitable options.',
  },
  {
    question: 'How do I get started?',
    answer: 'Send an enquiry with your goals, audience, preferred channels and timing. The team can then follow up to discuss a practical campaign plan.',
  },
  {
    question: 'Can campaign performance be measured?',
    answer: 'Digital campaign reporting can be tailored to the agreed objective, such as reach, engagement or enquiries. Reporting measures are confirmed as part of the campaign plan.',
  },
]

const metricViews = {
  Reach: {
    label: 'Visibility across selected audiences',
    path: 'M12 142 C70 132 92 126 134 114 S205 105 246 88 S322 78 366 60 S430 47 488 30',
    color: '#fb923c',
  },
  Engagement: {
    label: 'Interactions with campaign creative',
    path: 'M12 136 C58 118 92 128 134 103 S207 112 246 82 S317 96 366 59 S435 70 488 24',
    color: '#a78bfa',
  },
  Enquiries: {
    label: 'Actions aligned to your campaign goal',
    path: 'M12 148 C62 145 92 119 134 126 S202 92 246 101 S315 74 366 79 S431 40 488 22',
    color: '#34d399',
  },
}

export function ChannelStats() {
  const stats = [
    { value: 10, suffix: '+', label: 'digital growth services' },
    { value: 5, suffix: '', label: 'connected media channels' },
    { value: 1, suffix: '', label: 'coordinated campaign team' },
  ]

  return (
    <section aria-label="Digvijay Media at a glance" className="bg-[#101827] px-5 py-10 text-white sm:px-8 sm:py-12 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 70}>
            <div className={`py-2 sm:px-6 lg:px-8 ${index > 0 ? 'lg:border-l lg:border-white/15' : ''}`}>
              <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                <AnimatedCounter suffix={stat.suffix} value={stat.value} />
              </p>
              <p className="mt-2 text-xs font-semibold leading-5 text-slate-400">{stat.label}</p>
            </div>
          </Reveal>
        ))}
        <Reveal delay={210}>
          <div className="py-2 sm:px-6 lg:border-l lg:border-white/15 lg:px-8">
            <p className="text-2xl font-extrabold tracking-tight text-orange-300 sm:text-3xl">Maharashtra</p>
            <p className="mt-2 text-xs font-semibold leading-5 text-slate-400">local insight, wider reach</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function DigitalServicesSection({ compact = false }) {
  return (
    <section className={`px-5 sm:px-8 lg:px-10 ${compact ? 'py-14 sm:py-16' : 'py-16 sm:py-20 lg:py-24'}`} id="digital-services">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            eyebrow="Digital growth services"
            title="Make every click work harder."
            description="Build a connected digital presence with services that support your brand from discovery to enquiry."
          />
          <Link className="inline-flex w-fit items-center gap-2 text-sm font-bold text-slate-900 transition hover:text-orange-600" to="/contact-us">
            Plan your digital mix <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5">
          {digitalServices.map(({ title, description, icon: Icon }, index) => (
            <Reveal className="h-full" delay={(index % 5) * 55} key={title}>
              <Link
                className="group flex h-full min-h-[205px] flex-col rounded-2xl border border-slate-200/80 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-slate-900/5"
                to="/contact-us"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-50 text-orange-600 transition group-hover:bg-orange-500 group-hover:text-white">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-sm font-extrabold leading-5 text-slate-950">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[11px] font-bold text-slate-700 transition group-hover:gap-2 group-hover:text-orange-600">
                  Enquire <ArrowUpRight aria-hidden="true" size={14} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CampaignInsightsSection() {
  const [activeMetric, setActiveMetric] = useState('Reach')
  const reducedMotion = useReducedMotion()
  const metric = metricViews[activeMetric]

  return (
    <section className="relative overflow-hidden bg-[#101827] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="relative z-10">
          <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-300 sm:text-[11px]">Clear campaign reporting</p>
          <h2 className="text-[clamp(1.75rem,4vw,2.625rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-white">Know what your campaign is moving.</h2>
          <p className="mt-4 text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">Bring activity across channels into a clear view, then use the measures that match your campaign objective.</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {['Audience reach', 'Creative engagement', 'Qualified enquiries'].map((item, index) => (
              <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs font-semibold text-slate-200" key={item}>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-orange-400/15 text-[10px] font-extrabold text-orange-300">0{index + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 rounded-[26px] border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-orange-300">Campaign analytics · preview</p>
              <h3 className="mt-2 text-lg font-extrabold text-white sm:text-xl">{metric.label}</h3>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-300">Illustrative view</span>
          </div>

          <div aria-label="Choose a reporting metric" className="mt-5 flex flex-wrap gap-2" role="group">
            {Object.keys(metricViews).map((label) => (
              <button
                aria-pressed={activeMetric === label}
                className={`rounded-full px-3 py-2 text-[10px] font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300 ${activeMetric === label ? 'bg-orange-400 text-slate-950' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}
                key={label}
                onClick={() => setActiveMetric(label)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-[#0b1220]/80 p-3 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">Campaign trend</span>
              <span className="flex items-center gap-2 text-[9px] text-slate-400"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: metric.color }} /> Selected measure</span>
            </div>
            <svg aria-hidden="true" className="mt-3 h-40 w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 500 170">
              {[30, 65, 100, 135].map((y) => <line key={y} stroke="rgba(255,255,255,.09)" strokeDasharray="3 6" x1="0" x2="500" y1={y} y2={y} />)}
              <AnimatePresence mode="wait">
                <motion.path
                  animate={reducedMotion ? undefined : { pathLength: 1, opacity: 1 }}
                  d={metric.path}
                  fill="none"
                  initial={reducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
                  key={activeMetric}
                  stroke={metric.color}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="4"
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                />
              </AnimatePresence>
            </svg>
            <div className="mt-1 flex justify-between text-[8px] font-semibold uppercase tracking-wider text-slate-500">
              <span>Plan</span><span>Launch</span><span>Learn</span><span>Optimize</span>
            </div>
          </div>
          <p className="mt-3 text-[10px] leading-5 text-slate-400">Illustrative visualization only; not client performance data.</p>
        </div>
      </div>
    </section>
  )
}

export function ChannelToolsSection() {
  const channels = [
    { name: 'Google Ads', description: 'Search & paid media', icon: MousePointerClick },
    { name: 'Meta platforms', description: 'Social campaign planning', icon: Share2 },
    { name: 'Search & SEO', description: 'Organic discovery', icon: Search },
    { name: 'Web experiences', description: 'Websites & landing pages', icon: Monitor },
    { name: 'Email marketing', description: 'Audience communication', icon: Mail },
    { name: 'Campaign analytics', description: 'Measurement & reporting', icon: BarChart3 },
  ]

  return (
    <section className="bg-[#f5f3ee] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-600">Channels & measurement</p>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-[-0.04em] text-slate-950 sm:text-3xl">The right tools for a joined-up campaign.</h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Bring the channels that fit your audience and goals into one practical plan, with measurement agreed before launch.
          </p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ name, description, icon: Icon }, index) => (
            <Reveal delay={index * 45} key={name}>
              <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/80 p-4 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5 sm:p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-950 text-orange-300">
                  <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">{name}</h3>
                  <p className="mt-1 text-xs text-slate-500">{description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const reducedMotion = useReducedMotion()

  return (
    <section className="bg-[#fbf8f2] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24" id="faq">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div>
          <SectionTitle
            eyebrow="Frequently asked questions"
            title="A few things worth knowing."
            description="Start with the essentials. If you have a more specific brief, our team is one message away."
          />
          <Link className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-900 transition hover:text-orange-600" to="/contact-us">
            Ask us directly <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map(({ question, answer }, index) => {
            const isOpen = openIndex === index
            const answerId = `faq-answer-${index}`
            const questionId = `faq-question-${index}`

            return (
              <div key={question}>
                <h3>
                  <button
                    aria-controls={answerId}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-extrabold leading-6 text-slate-950 sm:py-6 sm:text-base"
                    id={questionId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    type="button"
                  >
                    {question}
                    <ChevronDown aria-hidden="true" className={`shrink-0 text-orange-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} size={18} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      animate={{ height: 'auto', opacity: 1 }}
                      className="overflow-hidden"
                      exit={{ height: 0, opacity: 0 }}
                      id={answerId}
                      initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                      role="region"
                      aria-labelledby={questionId}
                      transition={{ duration: reducedMotion ? 0 : 0.24, ease: 'easeOut' }}
                    >
                      <p className="max-w-2xl pb-5 pr-8 text-sm leading-7 text-slate-600 sm:pb-6">{answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
