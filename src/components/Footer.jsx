import { Link } from 'react-router-dom'
import {
  FiArrowUp,
  FiGlobe,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi'

function Footer() {
  const quickLinks = [
    ['About us', '/about-us'],
    ['Our services', '/services'],
    ['Our portfolio', '/clients#portfolio'],
    ['Our clients', '/clients'],
    ['Contact us', '/contact-us'],
  ]



  return (
    <footer aria-label="Digvijay Media footer" className="bg-[#111827] text-white">
      

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.35fr_0.65fr_1fr] lg:px-10 lg:py-16">
        <div>
          <Link aria-label="Digvijay Media home" className="inline-flex items-center" to="/">
            <img
              alt="Digvijay Media"
              className="h-20 w-20 rounded-full bg-white object-contain"
              src="/digvijay-media-logo.jpeg"
            />
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
            Complete advertising and marketing solutions across Maharashtra. From outdoor media and branding vans to LED, print and digital campaigns.
          </p>
          <Link
            className="mt-6 inline-flex rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-orange-600"
            to="/contact-us"
          >
            Start an enquiry
          </Link>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-bold text-white">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-400">
            {quickLinks.map(([label, to]) => (
              <li key={to}>
                <Link className="transition hover:text-orange-400" to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold text-white">Let’s build your brand reach</h2>
          <p className="mt-5 text-sm leading-7 text-slate-400">
            Tell us about your campaign, preferred location and budget. Our team will help you choose the right media mix.
          </p>
          <div className="mt-5 grid gap-3 text-sm">
            <a className="inline-flex items-center gap-2 text-slate-300 transition hover:text-orange-400" href="tel:+918446807929">
              <FiPhone aria-hidden="true" /> 8446807929
            </a>
           <a
  className="inline-flex items-center gap-2 break-all text-slate-300 transition hover:text-orange-400"
  href="mailto:digvijaymedia@gmail.com"
>
  <FiMail aria-hidden="true" />
  digvijaymedia@gmail.com
</a>
            <a className="inline-flex items-center gap-2 text-slate-300 transition hover:text-orange-400" href="https://www.instagram.com/digvijay_media/" rel="noreferrer" target="_blank">
              <FiInstagram aria-hidden="true" /> @digvijay_media
            </a>
           <a
  className="inline-flex items-center gap-2 text-slate-300 transition hover:text-orange-400"
  href="https://www.digvijaymedia.com"
  target="_blank"
  rel="noopener noreferrer"
>
  <FiGlobe aria-hidden="true" />
  www.digvijaymedia.com
</a>
<a
  className="inline-flex items-start gap-2 text-slate-300 transition hover:text-orange-400"
  href="https://www.google.com/maps/search/?api=1&query=SNo.+77+Sai+Krupa+Building%2C+Pune-Solapur+Road%2C+Manjri+BK%2C+Pune%2C+Maharashtra+412307"
  target="_blank"
  rel="noopener noreferrer"
>
  <FiMapPin className="mt-1 shrink-0" aria-hidden="true" />

  <span>
    SNo. 77 Sai Krupa Building,
    Pune-Solapur Road, Manjri BK,
    Pune, Maharashtra 412307
  </span>
</a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <span>© 2026 Digvijay Media. All rights reserved.</span>
          <span>Your Brand, Our Reach.</span>
          <button
            aria-label="Back to top"
            className="inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-white/15 px-4 py-2 font-semibold text-slate-300 transition hover:border-orange-400 hover:text-orange-300"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            type="button"
          >
            Back to top <FiArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
