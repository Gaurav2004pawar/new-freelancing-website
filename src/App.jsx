import { Suspense, lazy, useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import CustomCursor from './components/CustomCursor.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import IntroLoader from './components/IntroLoader.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'


const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const AboutPage = lazy(() => import('./pages/InfoPages.jsx').then((module) => ({ default: module.AboutPage })))
const ServicesPage = lazy(() => import('./pages/InfoPages.jsx').then((module) => ({ default: module.ServicesPage })))
const ClientsPage = lazy(() => import('./pages/InfoPages.jsx').then((module) => ({ default: module.ClientsPage })))
const ContactPage = lazy(() => import('./pages/InfoPages.jsx').then((module) => ({ default: module.ContactPage })))

function PageFallback() {
  return (
    <div aria-label="Loading page" className="grid min-h-[60svh] place-items-center">
      <span className="motion-safe:animate-spin rounded-full border-2 border-violet-600 border-t-transparent p-3" />
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        key={location.pathname}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        <Suspense fallback={<PageFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<Navigate replace to="/clients#portfolio" />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen overflow-hidden bg-white text-slate-950">
        <ScrollProgress />
        <CustomCursor />
        <IntroLoader />
        <Header />
        <AnimatedRoutes />
       
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
