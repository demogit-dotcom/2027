import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'About Omkar Electricals | Our Story',
  description: 'Learn about Omkar Electricals, a trusted electrical contractor serving Maharashtra since 2001.',
}

const highlights = [
  {
    title: 'Qualified electricians',
    text: 'Our licensed electrical contractors bring proven technical knowledge and careful workmanship to every job.',
    image: '/electrical-panel-work.png',
    link: 'Residential services',
    href: '/services/residential-wiring',
  },
  {
    title: 'Reliable advice',
    text: 'We listen, explain your options clearly and help you make confident decisions about your electrical needs.',
    image: '/electrician-hero.png',
    link: 'Contact our team',
    href: '/contact',
  },
  {
    title: 'Commercial solutions',
    text: 'From planned installations to ongoing maintenance, we support businesses and major project teams.',
    image: '/electrical-inspection.png',
    link: 'Commercial work',
    href: '/services/commercial-installation',
  },
  {
    title: 'Specialist services',
    text: 'Our team works across electrical installation, inspection, maintenance and infrastructure projects.',
    image: '/contractor-working.jpeg',
    link: 'View services',
    href: '/services',
  },
  {
    title: 'Responsive support',
    text: 'We coordinate projects with clear communication and a focus on keeping essential systems operating.',
    image: '/circuit-breaker-install.png',
    link: 'Get in touch',
    href: '/contact',
  },
  {
    title: 'Safety focused',
    text: 'We take compliance and safe working practices seriously, from the first site visit to project handover.',
    image: '/electrical-work.png',
    link: 'Our approach',
    href: '/services/safety-compliance',
  },
]

export default function About() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-image-waiting min-h-[570px] md:min-h-[720px]">
          <div className="mx-auto flex min-h-[570px] max-w-7xl flex-col items-start px-5 pb-20 pt-20 text-white md:min-h-[720px] md:px-12 md:pb-28 md:pt-28">
            <h1 className="max-w-3xl text-3xl font-semibold leading-tight md:text-[42px]">Locally owned, built on trust & experience</h1>
            <p className="mt-6 max-w-5xl text-justify text-base leading-7 text-white/90 md:text-lg">
              Omkar Electricals is a Government-Licensed Electrical Contractor providing reliable and professional electrical solutions across Maharashtra. With over two decades of experience, we specialize in electrical installation, wiring, cable laying, maintenance, testing, commissioning, and turnkey electrical projects for residential, commercial, industrial, institutional, and government sectors. Our experienced team combines technical expertise, quality workmanship, and safety-focused practices to deliver dependable solutions tailored to every project&apos;s requirements.
            </p>
            <Link href="/team" className="corporate-button corporate-button-green mt-16 min-w-52 text-center !font-medium !normal-case !text-base md:mt-28">Meet our team</Link>
          </div>
        </section>

        <section className="bg-white px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green text-2xl !font-semibold md:text-3xl">A trusted electrical partner since 2001</h2>
            <p className="mt-5 max-w-6xl text-justify text-sm leading-7 text-slate-600 md:text-base">
              Founded by Anil Ambekar, Omkar Electricals is a government-licensed electrical contracting company serving clients across Maharashtra. Our experienced workforce delivers residential, commercial, industrial, institutional and government electrical projects with care and consistency.
              <strong className="text-slate-900"> We put our clients first and provide dependable advice at every stage.</strong>
            </p>
          </div>
        </section>

        <section className="bg-[#f8f8f8] px-5 py-8 md:px-8 md:py-12">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {highlights.map((item) => (
              <article key={item.title} className="corporate-card grid grid-cols-1 overflow-hidden p-4 sm:grid-cols-[minmax(135px,0.9fr)_1.1fr] sm:p-5">
                <img src={item.image} alt="" className="h-52 w-full rounded-md object-cover sm:h-full sm:min-h-44" />
                <div className="px-0 py-5 sm:pl-5 sm:py-2">
                  <h3 className="section-title-green text-lg !font-semibold leading-6">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
                  <Link href={item.href} className="mt-4 inline-block font-bold normal-case tracking-wide text-slate-800 underline decoration-[#8bc34a] underline-offset-4">{item.link}</Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#333741] px-5 py-16 text-white md:px-10 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <h2 className="section-title-green text-3xl !font-medium">Talk to a local team you can trust</h2>
            <div>
              <p className="max-w-3xl text-sm leading-7 text-slate-200 md:text-base">We coordinate electrical services for homes and businesses across Maharashtra. Tell us about your project and we will help you plan the next step.</p>
              <Link href="/contact" className="corporate-button corporate-button-green mt-6 inline-flex !font-medium !normal-case !text-base">Call us today</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
