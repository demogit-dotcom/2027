import Link from 'next/link'

export function Footer() {
  return (
    <footer className="corporate-footer">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_0.8fr] lg:px-8">
        <div>
          <Link href="/" className="footer-brand !font-medium">Omkar Electricals</Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-slate-300">
            Reliable electrical services for residential, commercial, industrial, and government projects across Maharashtra since 2001.
          </p>
          <Link href="/about" className="corporate-button corporate-button-green mt-6 inline-flex">Learn more</Link>
        </div>

        <div>
          <h2 className="footer-heading">Services</h2>
          <ul className="footer-link-list">
            <li><Link href="/services/residential-wiring">Residential</Link></li>
            <li><Link href="/services/commercial-installation">Commercial</Link></li>
            <li><Link href="/services/industrial-electrical-work">Industrial</Link></li>
            <li><Link href="/area-of-work">Area of work</Link></li>
          </ul>
          <h2 className="footer-heading mt-8">Our story</h2>
          <ul className="footer-link-list">
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/team">Our team</Link></li>
            <li><Link href="/careers">Careers</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">Helpful links</h2>
          <ul className="footer-link-list">
            <li><Link href="/area-of-work">Project areas</Link></li>
            <li><Link href="/services">All services</Link></li>
            <li><Link href="/contact">Request a quote</Link></li>
          </ul>
          <h2 className="footer-heading mt-8">Licensed electrical contractors</h2>
          <p className="mt-4 text-sm text-slate-300">Serving Maharashtra since 2001</p>
        </div>

        <div>
          <h2 className="footer-heading">Contact</h2>
          <ul className="footer-link-list">
            <li><a href="https://wa.me/919209254245">WhatsApp our team</a></li>
            <li><a href="tel:+917721027474">+91 77210 27474</a></li>
            <li><Link href="/contact">Visit our office</Link></li>
          </ul>
          <h2 className="footer-heading mt-8">Stay connected</h2>
          <div className="mt-4 flex gap-3" aria-label="Social media links">
            <a href="https://www.facebook.com/" className="social-dot" aria-label="Facebook">f</a>
            <a href="https://www.instagram.com/" className="social-dot" aria-label="Instagram">ig</a>
            <a href="https://www.linkedin.com/" className="social-dot" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 px-5 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <span>© Omkar Electricals {new Date().getFullYear()} · Government Licensed Electrical Contractor</span>
        <Link href="/contact" className="footer-bottom-link">Contact and project enquiries</Link>
      </div>
    </footer>
  )
}
