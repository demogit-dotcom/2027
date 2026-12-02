'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { servicesData } from '@/lib/services-data'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/careers', label: 'Careers' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  return (
    <header className="corporate-header relative z-30">
      <nav className="mx-auto flex min-h-[78px] max-w-7xl items-center justify-between gap-6 px-5 py-3 md:px-8" aria-label="Main navigation">
        <Link href="/" className="relative z-10 flex shrink-0 items-baseline gap-2" aria-label="Omkar Electricals home">
          <span className="wordmark-main">Omkar</span>
          <span className="wordmark-accent">Electricals</span>
        </Link>

        <div className="hidden items-center gap-8 text-lg lg:flex">
          {navLinks.map((link) => link.label === 'Services' ? (
            <div
              key={link.href}
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
              onFocusCapture={() => setIsServicesOpen(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setIsServicesOpen(false)
                }
              }}
            >
              <Link
                href={link.href}
                className="corporate-nav-link !text-base"
                aria-label="Services and individual service pages"
                aria-haspopup="true"
                aria-expanded={isServicesOpen}
              >
                {link.label}
              </Link>
              <div className={`absolute left-0 top-full z-50 ${isServicesOpen ? 'flex' : 'hidden'} max-h-[min(70vh,34rem)] w-72 flex-col overflow-y-auto rounded-md border border-slate-200 bg-white p-2 shadow-xl`} aria-label="Individual services">
                <Link href={link.href} className="block rounded px-3 py-2.5 text-sm font-semibold leading-snug text-slate-800 hover:bg-lime-50 hover:text-lime-800 focus-visible:bg-lime-50 focus-visible:outline-none">All services</Link>
                {servicesData.map((service) => (
                  <Link key={service.id} href={`/services/${service.slug}`} className="block rounded px-3 py-2.5 text-sm leading-snug text-slate-800 hover:bg-lime-50 hover:text-lime-800 focus-visible:bg-lime-50 focus-visible:outline-none">
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <Link key={link.href} href={link.href} className="corporate-nav-link !text-base">
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="corporate-button corporate-button-green !px-[10px] !py-3 !text-base !font-normal !normal-case">
            Contact us today
          </Link>
        </div>

        <button
          type="button"
          className="relative z-10 inline-flex size-10 items-center justify-center rounded-md text-white lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isOpen && (
        <div className="absolute inset-x-0 top-full z-40 border-t border-white/10 bg-[#171727] px-5 py-5 shadow-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col items-stretch gap-1">
            {[...navLinks, { href: '/area-of-work', label: 'Area of Work' }].map((link) => link.label === 'Services' ? (
              <div key={link.href}>
                <Link href={link.href} className="mobile-nav-link" onClick={() => setIsOpen(false)}>
                  Services
                </Link>
                <div className="ml-2 flex flex-col gap-0.5 border-l border-lime-500/50 py-1 pl-3">
                  {servicesData.map((service) => (
                    <Link key={service.id} href={`/services/${service.slug}`} className="py-2 text-sm text-slate-200 hover:text-lime-400 focus-visible:text-lime-400" onClick={() => setIsOpen(false)}>
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className="mobile-nav-link" onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="corporate-button corporate-button-green mt-3 text-center" onClick={() => setIsOpen(false)}>
              Contact us today
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
