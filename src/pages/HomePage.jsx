import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import {
  FiArrowRight,
  FiArrowUpRight,
  FiAperture,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
  FiCoffee,
  FiCompass,
  FiFeather,
  FiHeart,
  FiHome,
  FiMapPin,
  FiMonitor,
  FiPackage,
  FiRadio,
  FiSun,
  FiTarget,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'
import EnquiryForm from '../components/EnquiryForm.jsx'
import HeroGrowthVisual from '../components/HeroGrowthVisual.jsx'
import ImageReveal from '../components/ImageReveal.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import TestimonialCarousel from '../components/TestimonialCarousel.jsx'
import {
  CampaignInsightsSection,
  ChannelStats,
  ChannelToolsSection,
  DigitalServicesSection,
  FAQSection,
} from '../components/DigitalMarketingSections.jsx'

const services = [
  {
    number: '01',
    title: 'Outdoor hoardings',
    description: 'High-impact outdoor hoarding advertising across Maharashtra.',
    icon: FiMapPin,
    image: '/services/outdoor-hoarding.jpeg',
  },
  {
    number: '02',
    title: 'Branding & LED vans',
    description: 'T-shape, L-shape and LED vans that take your brand into the market.',
    icon: FiRadio,
    image: '/services/mobile-led-van.jpeg',
  },
  {
    number: '03',
    title: 'Digital screens',
    description: 'LED displays, digital boards and digital screen advertising.',
    icon: FiMonitor,
    image: '/services/digital-screens.jpeg',
  },
  {
    number: '04',
    title: 'Performance marketing',
    description: 'Google Ads, Meta Ads, lead generation and campaign management.',
    icon: FiTrendingUp,
    image: 'photo-1460925895917-afdab827c52f',
  },
]

const steps = [
  ['01', 'Share your campaign goals', 'Tell us about your brand, audience and preferred locations.'],
  ['02', 'Choose the right media mix', 'We recommend outdoor, mobile, LED, print or digital options.'],
  ['03', 'Approve your campaign plan', 'Review placements, creatives, timings and campaign scope.'],
  ['04', 'Launch and monitor', 'Your campaign goes live with coordinated execution and reporting.'],
]

const brands = [
  { name: 'OUTDOOR MEDIA', icon: FiAperture },
  { name: 'BRANDING VANS', icon: FiCompass },
  { name: 'LED CAMPAIGNS', icon: FiSun },
  { name: 'BUS STOP ADS', icon: FiCoffee },
  { name: 'PRINT MEDIA', icon: FiHome },
  { name: 'PERFORMANCE ADS', icon: FiFeather },
]
const benefits = [
  { icon: FiTrendingUp, title: 'Campaign planning', text: 'A practical media plan aligned with your campaign goals.' },
  { icon: FiPackage, title: 'Multiple media formats', text: 'Outdoor, mobile, LED, print and digital options in one place.' },
  { icon: FiTarget, title: 'Local targeting', text: 'Place your brand across Maharashtra or focus on selected markets.' },
  { icon: FiUsers, title: 'End-to-end support', text: 'Coordinate formats, scheduling and campaign execution.' },
  { icon: FiHeart, title: 'Brand visibility', text: 'Build repeated awareness through the right mix of placements.' },
  { icon: FiCheck, title: 'Performance reporting', text: 'Use digital and lead-generation data to improve campaign outcomes.' },
]
const campaigns = [
  {
    type: 'Outdoor media',
    title: 'Be present along the routes people take every day.',
    description: 'Hoarding placements can help keep your message visible across the locations that matter to your campaign.',
    image: '/services/outdoor-hoarding.jpeg',
  },
  {
    type: 'Mobile campaigns',
    title: 'Bring the campaign directly to local audiences.',
    description: 'Branded and LED vans can take campaign creative into selected neighbourhoods, routes and events.',
    image: '/services/mobile-led-van.jpeg',
  },
  {
    type: 'Digital screens',
    title: 'Make your message part of the public environment.',
    description: 'Digital screen placements offer a dynamic way to present campaign creative in shared spaces.',
    image: '/services/digital-screens.jpeg',
  },
]

function HomePage() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const [activeCampaign, setActiveCampaign] = useState(0)
  const heroRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    if (!heroRef.current || reducedMotion) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        '.hero-enter',
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out', clearProps: 'all' },
      )
    }, heroRef)

    return () => context.revert()
  }, [reducedMotion])

  function handleHeroPointerMove(event) {
    if (event.pointerType === 'touch' || reducedMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    setPointer({
      x: (event.clientX - bounds.left) / bounds.width - 0.5,
      y: (event.clientY - bounds.top) / bounds.height - 0.5,
    })
  }

  return (
    <main>
      <section className="relative overflow-hidden bg-white pt-16 text-slate-950 sm:pt-20 lg:pt-24" ref={heroRef}>
        <div className="pointer-events-none absolute -right-36 -top-36 h-[480px] w-[480px] rounded-full border border-orange-100 sm:h-[650px] sm:w-[650px]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-orange-100 sm:h-[500px] sm:w-[500px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-8 sm:gap-10 sm:px-8 sm:pb-14 sm:pt-12 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-10 lg:py-20">
          <div className="relative z-10">
            <p className="hero-enter mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-orange-600 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Advertising across Maharashtra
            </p>
            <h1 className="hero-enter max-w-2xl text-[42px] font-extrabold leading-[1.04] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-[68px]">
              Your Brand,<br className="hidden sm:block" /> <span className="text-orange-500">Our Reach.</span>
              <br className="hidden sm:block" /> Be Seen Everywhere.
            </h1>
            <p className="hero-enter mt-6 max-w-lg text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Complete advertising and marketing solutions across Maharashtra. From outdoor hoardings to digital performance campaigns, we help your brand reach the right audience.
            </p>
            <div className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="inline-flex items-center justify-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600" to="/contact-us">
                Start your campaign <FiArrowUpRight aria-hidden="true" />
              </Link>
              <Link className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold text-slate-800 transition hover:text-orange-600" to="/services">
                Explore services <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
            <p className="hero-enter mt-9 text-xs font-semibold tracking-wide text-slate-500 sm:mt-12">
              OUTDOOR <span className="px-2 text-orange-500">/</span> MOBILE <span className="px-2 text-orange-500">/</span> DIGITAL
            </p>
          </div>
          <div
            className="relative mx-auto w-full max-w-[560px] [perspective:1000px] lg:mx-0"
            onPointerLeave={() => setPointer({ x: 0, y: 0 })}
            onPointerMove={handleHeroPointerMove}
          >
            <div className="absolute -right-4 -top-5 z-10 hidden h-24 w-24 rounded-full border border-orange-300/70 motion-safe:animate-[spin_22s_linear_infinite] sm:block sm:h-32 sm:w-32">
              <span className="absolute -left-1 top-1/2 h-3 w-3 rounded-full bg-violet-500 shadow-[0_0_20px_4px_rgba(139,92,246,0.3)]" />
            </div>
            <div
              className="relative transition-transform duration-300 ease-out motion-reduce:transform-none"
              style={{ transform: `rotateX(${-pointer.y * 3}deg) rotateY(${pointer.x * 4}deg)` }}
            >
              <div className="absolute -left-3 top-8 z-10 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl shadow-slate-900/10 motion-safe:animate-[float_5s_ease-in-out_infinite] sm:-left-7 sm:top-14 sm:p-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-100 to-orange-100 text-lg text-violet-600"><FiArrowUpRight aria-hidden="true" /></span>
                  <span className="text-xs font-bold leading-5 text-slate-800">More reach<br />less spend</span>
                </div>
              </div>
              <HeroGrowthVisual />
              <div className="absolute -bottom-5 right-3 rounded-2xl bg-slate-950 px-5 py-4 text-white shadow-xl motion-safe:animate-[float_6s_ease-in-out_infinite] [animation-delay:700ms] sm:bottom-6 sm:-right-5 sm:px-6 sm:py-5">
                <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">01 <span className="text-orange-400">→</span> ∞</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-300">Advertising across Maharashtra</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10 lg:py-28">
        <div className="relative">
        <ImageReveal alt="Outdoor advertising hoarding in a roadside location" className="h-[340px] rounded-[28px] sm:h-[470px] sm:rounded-[34px]" src="/services/outdoor-hoarding.jpeg" />
          <div className="absolute -bottom-5 right-4 rounded-2xl bg-orange-500 px-5 py-4 text-white sm:-right-5 sm:px-7 sm:py-5">
            <p className="text-xl font-extrabold tracking-tight">Plan <span className="text-orange-200">/</span> Place</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.13em]">Media for your market</p>
          </div>
        </div>
        <div className="lg:py-2">
          <SectionTitle eyebrow="Complete media solutions" title="The right format for every brand goal." />
          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            Digvijay Media combines outdoor, mobile, print, screen and performance channels to build strong campaign coverage.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            Our team helps you select locations, formats and campaign strategies that match your audience and budget.
          </p>
          <Link className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-slate-950 hover:text-orange-500" to="/about-us">
            More about Digvijay Media <span aria-hidden="true">↗</span>
          </Link>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {[['01', 'Outdoor hoarding reach'], ['02', 'Mobile local coverage'], ['03', 'LED and digital impact'], ['04', 'Measurable performance']].map(([number, text]) => (
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:p-5" key={number}>
                <span className="text-[10px] font-extrabold tracking-widest text-orange-500">{number}</span>
                <p className="mt-2 text-xs font-bold leading-5 text-slate-800 sm:text-sm">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <Reveal><SectionTitle centered eyebrow="Why Digvijay Media" title="One partner. Complete advertising reach." description="Plan, place and manage your campaign across a wide mix of media formats." /></Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }, index) => (
              <Reveal className="h-full" delay={index * 70} key={title}>
                <article className="h-full rounded-2xl border border-slate-100 bg-white p-5 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg hover:shadow-slate-900/5 sm:p-6">
                  <Icon aria-hidden="true" className="text-xl text-orange-500" />
                  <h3 className="mt-4 text-sm font-extrabold text-slate-900 sm:text-base">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fbf8f2] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionTitle eyebrow="What we do" title="Media that moves your brand." description="From the street to the screen, find the right stage for your next big idea." />
            <Link className="inline-flex w-fit items-center gap-2 text-sm font-bold text-slate-900 hover:text-orange-500" to="/services">Explore all services <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {services.map((service) => (
              <motion.div
                className="[transform-style:preserve-3d]"
                key={service.number}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                whileHover={reducedMotion ? undefined : { y: -7, rotateX: 2, rotateY: -2, scale: 1.015 }}
              >
                <Link className="group block overflow-hidden rounded-[22px] border border-slate-200/80 bg-white transition hover:border-violet-200 hover:shadow-xl hover:shadow-violet-950/10" to="/services">
                  <div className="relative h-36 overflow-hidden sm:h-40">
                    <img alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" src={service.image.startsWith('/') ? service.image : `https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=700&q=80`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                    <span className="absolute right-4 top-4 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-[9px] font-bold tracking-[0.16em] text-white backdrop-blur-md">{service.number}</span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between">
                      <h3 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">{service.title}</h3>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet-50 text-lg text-violet-600 transition group-hover:rotate-[-8deg] group-hover:bg-violet-600 group-hover:text-white"><service.icon aria-hidden="true" /></span>
                    </div>
                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-500">{service.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-slate-800 transition group-hover:gap-3 group-hover:text-violet-600">Know more <FiArrowUpRight aria-hidden="true" /></span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Our brand partners" className="overflow-hidden border-y border-slate-100 bg-white py-8 sm:py-10">
        <p className="mb-6 text-center text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">Media formats we manage</p>
        <div className="overflow-hidden">
          <div className="motion-safe:animate-[brand-marquee_24s_linear_infinite] hover:[animation-play-state:paused] flex w-max items-center gap-8 sm:gap-14">
            {[...brands, ...brands].map(({ name, icon: Icon }, index) => (
              <span aria-hidden={index >= brands.length} className="flex items-center gap-3 whitespace-nowrap text-[11px] font-black tracking-[0.16em] text-slate-400 sm:text-xs" key={`${name}-${index}`}>
                <Icon aria-hidden="true" className={`h-5 w-5 shrink-0 ${index % 2 === 0 ? 'text-orange-500' : 'text-violet-600'}`} strokeWidth={1.8} />
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ChannelStats />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28" id="how-it-works">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <SectionTitle eyebrow="Simple by design" title="A good deal, in four steps." description="A clear, collaborative process from our first conversation to your campaign launch." />
            <Link className="mt-7 inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-xs font-bold hover:border-orange-500 hover:text-orange-500" to="/contact-us">Start a conversation <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {steps.map(([number, title, description], index) => (
              <Reveal key={number} delay={index * 100}>
              <div className="grid grid-cols-[48px_1fr] gap-4 py-5 sm:grid-cols-[64px_1fr] sm:gap-5 sm:py-6">
                <span className="pt-1 text-sm font-extrabold text-orange-500">{number}</span>
                <div>
                  <h3 className="text-base font-extrabold tracking-tight text-slate-950 sm:text-lg">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#101827] px-5 py-12 text-white sm:px-8 sm:py-14 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {[
            ['01', 'Outdoor', 'Hoardings · Bus shelters'],
            ['02', 'Mobile', 'Branding vans · LED vans'],
            ['03', 'Digital', 'Screens · Digital campaigns'],
            ['04', 'Performance', 'Google Ads · Meta Ads'],
          ].map(([number, title, formats], index) => (
            <div className={`border-white/15 py-3 sm:px-6 lg:px-8 ${index > 0 ? 'sm:border-l' : ''}`} key={title}>
              <span className="text-[10px] font-extrabold tracking-[0.16em] text-orange-300">{number}</span>
              <h2 className="mt-2 text-lg font-extrabold">{title}</h2>
              <p className="mt-1 text-xs leading-5 text-slate-400">{formats}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle eyebrow="Campaign spotlight" title="Media in the real world." description="Explore examples of outdoor, mobile and digital placements from campaigns in the field." />
          <Link className="inline-flex w-fit items-center gap-2 text-sm font-bold text-slate-900 hover:text-orange-500" to="/clients#portfolio">See portfolio <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="mt-10 grid overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-xl shadow-slate-900/5 md:grid-cols-[1.1fr_0.9fr]">
          <div className="group relative min-h-[280px] overflow-hidden sm:min-h-[400px]">
            <motion.img
              alt={`${campaigns[activeCampaign].type} campaign inspiration`}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              key={campaigns[activeCampaign].image}
              src={campaigns[activeCampaign].image.startsWith('/') ? campaigns[activeCampaign].image : `https://images.unsplash.com/${campaigns[activeCampaign].image}?auto=format&fit=crop&w=1100&q=85`}
              initial={reducedMotion ? false : { opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-slate-950/25 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md sm:bottom-7 sm:left-7">
              Campaign example · 0{activeCampaign + 1}
            </span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                key={campaigns[activeCampaign].type}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-violet-600">{campaigns[activeCampaign].type}</p>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-[-0.04em] text-slate-950 sm:text-3xl">{campaigns[activeCampaign].title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{campaigns[activeCampaign].description}</p>
              </motion.div>
            </AnimatePresence>
            <div aria-label="Choose a campaign type" className="mt-7 flex flex-wrap gap-2">
              {campaigns.map((campaign, index) => (
                <button
                  aria-pressed={activeCampaign === index}
                  className={`rounded-full px-4 py-2.5 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 ${activeCampaign === index ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-600 hover:bg-violet-50 hover:text-violet-700'}`}
                  key={campaign.type}
                  onClick={() => setActiveCampaign(index)}
                  type="button"
                >
                  {campaign.type}
                </button>
              ))}
            </div>
            <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
              <Link className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 transition hover:text-violet-600" to="/clients#portfolio">Explore portfolio <FiArrowUpRight aria-hidden="true" /></Link>
              <div className="flex gap-2">
                <button aria-label="Previous campaign" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 transition hover:border-violet-500 hover:text-violet-600" onClick={() => setActiveCampaign((activeCampaign + campaigns.length - 1) % campaigns.length)} type="button"><FiChevronLeft aria-hidden="true" /></button>
                <button aria-label="Next campaign" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 transition hover:border-violet-500 hover:text-violet-600" onClick={() => setActiveCampaign((activeCampaign + 1) % campaigns.length)} type="button"><FiChevronRight aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f3ee] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionTitle eyebrow="Campaigns in the field" title="Different formats. One clear purpose." description="A look at the outdoor, mobile and screen placements available for your next campaign." />
            <Link className="inline-flex w-fit items-center gap-2 text-sm font-bold text-slate-900 transition hover:text-orange-600" to="/clients#portfolio">
              Explore campaign formats <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Outdoor media', '/services/outdoor-hoarding.jpeg', 'Roadside hoarding placement'],
              ['Mobile activation', '/services/mobile-led-van.jpeg', 'Branded LED van campaign'],
              ['Cycle advertising', '/services/cycle-advertising.jpeg', 'Street-level cycle advertising'],
              ['Digital screens', '/services/digital-screens.jpeg', 'Digital screens in a public venue'],
            ].map(([title, image, alt], index) => (
              <Reveal key={title} delay={index * 60}>
                <article className="group relative h-[300px] overflow-hidden rounded-[22px] bg-slate-900 sm:h-[340px]">
                  <img alt={alt} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" src={image} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/5 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-orange-300">Media format · 0{index + 1}</p>
                      <h3 className="mt-2 text-base font-extrabold text-white">{title}</h3>
                    </div>
                    <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/40 text-white transition group-hover:border-orange-400 group-hover:bg-orange-400 group-hover:text-slate-950">↗</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle eyebrow="Plan with purpose" title="Choose the right media mix." description="Explore campaign formats and find the ones that fit your audience, location and objectives." />
          <Link className="inline-flex w-fit items-center gap-2 text-sm font-bold text-slate-900 hover:text-orange-500" to="/services">View all services <FiArrowRight aria-hidden="true" /></Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Outdoor & bus shelter advertising', 'Plan physical placements around the areas and routes that matter to your campaign.', '/services/outdoor-hoarding.jpeg'],
            ['Mobile branding & LED vans', 'Take campaign creative into selected neighbourhoods, routes and events.', '/services/mobile-led-van.jpeg'],
            ['Digital screens & displays', 'Schedule visual creative in digital screen environments and public venues.', '/services/digital-screens.jpeg'],
          ].map(([title, excerpt, photo]) => (
            <Link className="group overflow-hidden rounded-[20px] border border-slate-100 bg-white transition hover:-translate-y-1 hover:shadow-lg" key={title} to="/services">
              <img alt="" className="h-48 w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" src={photo} />
              <div className="p-5 sm:p-6"><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-orange-500">Our services</p><h3 className="mt-3 text-base font-extrabold leading-6 text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{excerpt}</p><span className="mt-4 inline-flex items-center gap-2 text-xs font-bold">Explore service <FiArrowUpRight aria-hidden="true" /></span></div>
            </Link>
          ))}
        </div>
      </section>

      <DigitalServicesSection />

      <CampaignInsightsSection />

      <ChannelToolsSection />

      <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <SectionTitle centered eyebrow="Words from our partners" title="Built on clear plans and dependable support." description="A few partner perspectives on working with Digvijay Media." />
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      <FAQSection />

      <section className="bg-[#fbf8f2] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24" id="enquire">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionTitle eyebrow="Let’s get started" title="What could your brand do with more reach?" description="Tell us a little about your business. Our team will be in touch to explore the possibilities." />
            <div className="mt-7 space-y-3 text-sm text-slate-600">
              <a className="block transition hover:text-orange-500" href="https://wa.me/918446807929" rel="noreferrer" target="_blank">WhatsApp: +91 84468 07929</a>
              <p className="text-slate-500">Advertising solutions across Maharashtra</p>
            </div>
          </div>
          <div className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm sm:p-8">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-slate-950 px-6 py-10 text-white sm:rounded-[34px] sm:px-12 sm:py-14 lg:px-16 lg:py-16">
          <div className="grid items-center gap-9 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.22em] text-orange-400">Ready when you are</p>
              <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">Put your brand where it matters.</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">Let’s find a smarter way to put your brand in the spotlight.</p>
            </div>
            <Link className="inline-flex w-fit items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-orange-600" to="/contact-us">Enquire now <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default HomePage
