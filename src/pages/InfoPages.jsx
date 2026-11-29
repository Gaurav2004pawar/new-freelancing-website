import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import EnquiryForm from '../components/EnquiryForm.jsx'
import ImageReveal from '../components/ImageReveal.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { DigitalServicesSection } from '../components/DigitalMarketingSections.jsx'

function PageIntro({ label, title, description }) {
  return (
    <section className="bg-[#fbf8f2] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-[11px] font-extrabold uppercase tracking-[0.22em] text-orange-500">{label}</p>
        <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-[-0.05em] text-slate-950 sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">{description}</p>
      </div>
    </section>
  )
}

export function AboutPage() {
  return (
    <main>
      <PageIntro label="About Digvijay Media" title="Complete advertising solutions, built for Maharashtra." description="We help brands reach the right audience through outdoor, print, digital and performance-led advertising." />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-10 lg:py-24">
        <ImageReveal alt="Advertising team planning a campaign" className="h-[320px] rounded-[28px] sm:h-[440px]" src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85" />
        <div><SectionTitle eyebrow="Our purpose" title="Your Brand, Our Reach." /><p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">Digvijay Media delivers complete advertising and marketing solutions across Maharashtra. We combine local market understanding with a broad range of media formats to build campaigns that create strong, lasting visibility.</p><p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">From outdoor hoardings and branding vans to print, LED and performance marketing, our team helps you choose the right channels and execute with confidence.</p><Link className="mt-7 inline-flex rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white hover:bg-orange-600" to="/contact-us">Discuss your campaign ↗</Link></div>
      </section>
    </main>
  )
}

const services = [
  {
    number: '01',
    category: 'Out-of-home',
    title: 'Outdoor advertising',
    description: 'Put your message in the places your audience already travels. We help plan outdoor placements around your location, campaign period and audience.',
    formats: ['Hoardings', 'Bus shelters', 'Local placements'],
    image: '/services/outdoor-hoarding.jpeg',
    imageAlt: 'Outdoor advertising hoarding beside a busy road',
  },
  {
    number: '02',
    category: 'Mobile campaigns',
    title: 'Branding & LED vans',
    description: 'Take your campaign beyond a fixed location with branded vehicles, mobile displays and route-based activations for launches and local promotions.',
    formats: ['Branding vans', 'LED vans', 'Route planning'],
    image: '/services/mobile-led-van.jpeg',
    imageAlt: 'Branded mobile LED advertising van',
  },
  {
    number: '03',
    category: 'Street-level reach',
    title: 'Cycle advertising',
    description: 'Bring campaign materials directly into neighbourhoods with cycle-based advertising. A flexible option for local awareness and ground-level visibility.',
    formats: ['Local routes', 'Campaign branding', 'Area coverage'],
    image: '/services/cycle-advertising.jpeg',
    imageAlt: 'Branded cycle advertising units displayed along a street',
  },
  {
    number: '04',
    category: 'Digital out-of-home',
    title: 'Digital screens & LED displays',
    description: 'Use visual digital placements to deliver campaign creative in public and high-footfall environments. We can help coordinate screen selection and scheduling.',
    formats: ['LED displays', 'Digital boards', 'Screen campaigns'],
    image: '/services/digital-screens.jpeg',
    imageAlt: 'Digital advertising screens installed in a public waiting area',
  },
]

export function ServicesPage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#101827] text-white">
        <div className="absolute -right-32 -top-40 -z-10 h-[520px] w-[520px] rounded-full border border-white/10" />
        <div className="absolute -right-16 -top-24 -z-10 h-[380px] w-[380px] rounded-full border border-white/10" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-10 lg:py-24">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-300 sm:text-xs">
              <span className="h-px w-8 bg-orange-400" /> Advertising services
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] sm:text-6xl lg:text-[68px]">
              The right place.<br />The right people.<br /><span className="text-orange-400">A stronger presence.</span>
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              From roadside visibility to mobile and digital campaigns, we help businesses plan advertising that fits their audience, location and goals across Maharashtra.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-orange-400" to="/contact-us">
                Plan a campaign <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <a className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5" href="#service-options">
                Explore services <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="mt-8 text-xs font-semibold tracking-wide text-slate-400">
              OUTDOOR <span className="px-2 text-orange-400">/</span> MOBILE <span className="px-2 text-orange-400">/</span> DIGITAL
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[560px]">
            <ImageReveal
              alt="A branded mobile advertising van on location"
              className="h-[300px] rounded-[26px] border border-white/10 sm:h-[420px] sm:rounded-[34px]"
              src="/services/branded-van.jpeg"
            />
            <div className="absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#172235]/95 p-4 shadow-2xl backdrop-blur-md sm:bottom-6 sm:-left-8 sm:right-8 sm:p-5">
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-orange-300">Built around your brief</p>
                <p className="mt-1 text-sm font-bold text-white sm:text-base">One team. Multiple media options.</p>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-orange-300" aria-hidden="true">
                ↗
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fbf8f2] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-600">Services</p>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-[-0.04em] text-slate-950 sm:text-3xl">Make every placement earn its place.</h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            We help you compare formats and shape a campaign around where you need to show up—not a one-size-fits-all media package.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24" id="service-options">
        <div className="space-y-7 sm:space-y-10">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 70}>
              <article className={`group grid overflow-hidden rounded-[26px] border border-slate-200/80 bg-white transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-2xl hover:shadow-slate-900/10 md:grid-cols-2 ${index % 2 === 1 ? 'md:[&>div:first-child]:order-2' : ''}`}>
                <div className="relative min-h-[250px] overflow-hidden sm:min-h-[330px]">
                  <img
                    alt={service.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                    src={service.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <span className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-slate-950/30 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm sm:bottom-7 sm:left-7">
                    {service.category}
                  </span>
                  <span className="absolute right-5 top-5 text-xs font-extrabold tracking-[0.16em] text-white/90 sm:right-7 sm:top-7">
                    {service.number}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-600">Media solution · {service.number}</p>
                  <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-[-0.04em] text-slate-950 sm:text-3xl">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.formats.map((format) => (
                      <li className="rounded-full bg-slate-100 px-3 py-2 text-[10px] font-bold text-slate-700 sm:text-xs" key={format}>
                        {format}
                      </li>
                    ))}
                  </ul>
                  <Link className="mt-7 inline-flex w-fit items-center gap-2 border-b border-orange-400 pb-1 text-sm font-bold text-slate-950 transition-all hover:gap-3 hover:text-orange-600" to="/contact-us">
                    Discuss this service <ArrowUpRight aria-hidden="true" size={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#f5f3ee] px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-600">More ways to reach people</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.045em] text-slate-950">The campaign mix is yours to shape.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Add supporting channels to extend your campaign across the moments that matter to your audience.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2">
            {[
              ['Print media', 'Newspaper and magazine advertising planned around your campaign and market.'],
              ['Digital advertising', 'Creative-led campaigns to build awareness across relevant digital channels.'],
              ['Performance marketing', 'Google and Meta campaign management with lead-generation objectives.'],
              ['Campaign coordination', 'Bring formats, creative requirements, locations and schedules together.'],
            ].map(([title, description], index) => (
              <Reveal key={title} delay={index * 60}>
                <article className="h-full bg-white p-5 transition-colors hover:bg-orange-50/60 sm:p-7">
                  <span className="text-[10px] font-extrabold tracking-[0.16em] text-orange-600">0{index + 5}</span>
                  <h3 className="mt-3 text-base font-extrabold text-slate-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DigitalServicesSection compact />

      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[28px] bg-[#111827] px-6 py-9 text-white sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-12">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-300">Start with a conversation</p>
            <h2 className="mt-3 max-w-2xl text-2xl font-extrabold leading-tight tracking-[-0.04em] sm:text-3xl">Let’s find the right media for your next campaign.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">Share your goals, target locations and timing. We’ll help you explore practical options.</p>
          </div>
          <Link className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-orange-400" to="/contact-us">
            Talk to our team <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}

export function ClientsPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const reducedMotion = useReducedMotion()
  const { hash } = useLocation()
  const filters = ['All', 'Outdoor', 'Mobile', 'Screens', 'Print', 'Digital', 'Performance']
  const projects = [
    { title: 'Maharashtra reach', category: 'Digital', details: 'Campaign planning for cities and local markets across the state.', photo: 'photo-1521737711867-e3b97375f902' },
    { title: 'Real estate launch | Pune hoardings', category: 'Outdoor', details: 'A city-focused hoarding plan designed to build visibility around key residential and commercial corridors.', photo: 'photo-1519501025264-65ba15a82390' },
    { title: 'FMCG promotion | Nashik bus stops', category: 'Outdoor', details: 'Bus stop placements designed to keep consumer brands visible in high-footfall neighbourhoods.', photo: 'photo-1528909514045-2fa4ac7a08ba' },
    { title: 'Retail launch | Branding van campaign', category: 'Mobile', details: 'T-shape and L-shape branding vans take a new store launch directly to local audiences.', photo: 'photo-1556761175-b413da4baf72' },
    { title: 'Automotive promotion | LED van tour', category: 'Mobile', details: 'A mobile LED campaign concept for showcasing a new vehicle across selected markets.', photo: 'photo-1460925895917-afdab827c52f' },
    { title: 'Neighbourhood retail | Cycle advertising', category: 'Mobile', details: 'Street-level cycle advertising helps local promotions connect with nearby communities.', photo: 'photo-1445116572660-236099ec97a0' },
    { title: 'Lifestyle brand | Digital screens', category: 'Screens', details: 'Digital boards and LED screens create high-impact visibility in selected public locations.', photo: 'photo-1593359677879-a4bb92f829d1' },
    { title: 'Event promotion | LED display campaign', category: 'Screens', details: 'A coordinated screen campaign to promote event dates, highlights and calls to action.', photo: 'photo-1492684223066-81342ee5ff30' },
    { title: 'Education admissions | Newspaper campaign', category: 'Print', details: 'Newspaper advertising concept to share course information and admissions details with families.', photo: 'photo-1504711434969-e33886168f5c' },
    { title: 'Travel promotion | Magazine campaign', category: 'Print', details: 'A polished print concept presenting seasonal destinations and travel offers.', photo: 'photo-1500530855697-b586d89ba3ee' },
    { title: 'Consumer brand | Digital advertising', category: 'Digital', details: 'A digital campaign concept to build awareness and connect with relevant online audiences.', photo: 'photo-1460925895917-afdab827c52f' },
    { title: 'Retail enquiries | Google & Meta Ads', category: 'Performance', details: 'Paid search and social campaign planning focused on relevant traffic and store enquiries.', photo: 'photo-1551288049-bebda4e38f71' },
    { title: 'Home services | Lead generation', category: 'Performance', details: 'Campaign management and lead generation concept designed to turn interest into enquiries.', photo: 'photo-1552664730-d307ca884978' },
  ]
  const filteredProjects = activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter)

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash === '#portfolio') {
        document.getElementById('portfolio')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
      } else if (!hash) {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [hash, reducedMotion])

  return (
    <main>
      <PageIntro label="Our clients" title="Campaign concepts built around your audience." description="Explore illustrative campaign ideas across outdoor, mobile, screen, print and digital media. Every plan can be tailored to your brand, audience and target locations across Maharashtra." />
      <section className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20 lg:px-10" id="portfolio">
        <div className="mb-8 max-w-2xl">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-600">Our portfolio</p>
          <h2 className="mt-3 text-2xl font-extrabold leading-tight tracking-[-0.04em] text-slate-950 sm:text-3xl">Campaign formats that make brands visible.</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">Explore advertising formats available for planned, targeted campaigns across Maharashtra.</p>
        </div>
        <div aria-label="Filter clients and portfolio by campaign type" className="mb-8 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className={`rounded-full px-4 py-2.5 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${activeFilter === filter ? 'bg-violet-700 text-white' : 'border border-slate-200 text-slate-600 hover:border-violet-300 hover:text-violet-700'}`}
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
        <motion.div aria-live="polite" layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                animate={{ opacity: 1, y: 0 }}
                className={`group overflow-hidden rounded-[24px] border border-slate-100 bg-white ${index === 0 && activeFilter === 'All' ? 'sm:col-span-2 sm:grid sm:grid-cols-[1.2fr_0.8fr]' : ''}`}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                key={project.title}
                layout
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
                whileHover={reducedMotion ? undefined : { y: -4 }}
              >
                <div className="overflow-hidden">
                  <img alt={`${project.category} campaign concept`} className="h-56 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-72" loading="lazy" src={`https://images.unsplash.com/${project.photo}?auto=format&fit=crop&w=1000&q=85`} />
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-600">Illustrative campaign · {project.category}</p>
                  <h2 className="mt-3 text-xl font-extrabold">{project.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-500">{project.details}</p>
                  <Link className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-slate-700 transition group-hover:gap-3 group-hover:text-violet-700" to="/contact-us">Discuss a similar campaign <ArrowUpRight aria-hidden="true" size={15} /></Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <div className="mt-10 grid gap-6 rounded-[28px] bg-slate-950 p-6 text-white sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-400">Work with Digvijay Media</p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Let’s plan your next campaign.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">Contact our team to discuss outdoor, mobile, LED, print or digital advertising requirements across Maharashtra.</p>
            <a className="mt-5 inline-block text-sm font-bold text-orange-400 hover:text-orange-300" href="https://wa.me/918446807929" rel="noreferrer" target="_blank">
              WhatsApp: +91 84468 07929
            </a>
          </div>
          <Link className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white hover:bg-orange-600" to="/contact-us">
            Send an enquiry <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}

export function ContactPage() {
  return (
    <main>
      <PageIntro label="Let’s talk" title="Plan your next advertising campaign." description="Share your brand, location and media requirements. The Digvijay Media team will help you choose the right advertising solution." />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10">
        <div><SectionTitle eyebrow="Get in touch" title="Let’s build your brand reach." /><div className="mt-7 space-y-4 text-sm text-slate-600"><a className="block font-semibold text-slate-800 hover:text-orange-500" href="https://wa.me/918446807929" rel="noreferrer" target="_blank">WhatsApp: +91 84468 07929</a><p>Advertising solutions across Maharashtra</p><p>Outdoor, mobile, LED, print and digital media</p></div></div>
        <div className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-8">
          <EnquiryForm />
        </div>
      </section>
    </main>
  )
}
