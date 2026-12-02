import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Our Team | Omkar Electricals',
  description: 'Meet the people and specialists behind Omkar Electricals.',
}

const teamAreas = [
  {
    title: 'Electrical project team',
    text: 'Qualified professionals plan and deliver electrical installations for residential, commercial and industrial projects.',
  },
  {
    title: 'Service electricians',
    text: 'Our field team completes repairs, upgrades and ongoing maintenance with attention to safety and detail.',
  },
  {
    title: 'Project coordination',
    text: 'Dedicated coordination keeps clients, contractors and project teams informed from the first discussion to handover.',
  },
  {
    title: 'Technical support',
    text: 'Experienced specialists help assess requirements and recommend practical solutions for each site.',
  },
]

export default function TeamPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-image-waiting min-h-[330px] md:min-h-[410px]">
          <div className="mx-auto flex min-h-[330px] max-w-7xl flex-col justify-center px-5 pb-10 pt-16 text-white md:min-h-[410px] md:px-12">
            <p className="mb-3 font-bold uppercase tracking-[0.18em] text-[#9bd05c]">The people behind the work</p>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">Experience and dedication, on every project</h1>
            <p className="mt-5 max-w-4xl text-base leading-7 text-white/90 md:text-lg">Our skilled electrical contractors and support team deliver reliable service with a focus on quality, safety and clear communication.</p>
          </div>
        </section>

        <section className="bg-white px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-7xl">
            <article className="grid gap-6 border-b border-slate-400/80 pb-10 md:grid-cols-[180px_1fr] md:gap-8 md:pb-12">
              <div className="flex min-h-48 items-center justify-center rounded-md bg-[#e8eddf] text-5xl font-light tracking-tight text-[#171727]" aria-hidden="true">AA</div>
              <div>
                <h2 className="section-title-green text-2xl">Anil Ambekar</h2>
                <p className="mt-2 font-semibold text-slate-800">Founder and Director</p>
                <p className="mt-4 max-w-5xl text-sm leading-7 text-slate-600 md:text-base">Anil Ambekar leads Omkar Electricals, bringing more than two decades of electrical contracting experience to the business. Since 2001, he and the team have built a reputation for dependable service and quality project delivery across Maharashtra.</p>
              </div>
            </article>

            <div className="grid gap-8 border-b border-slate-400/80 py-10 sm:grid-cols-2 lg:grid-cols-4 md:py-12">
              {teamAreas.map((area, index) => (
                <article key={area.title} className="flex flex-col items-start">
                  <span className="flex size-12 items-center justify-center rounded-full border border-[#8bc34a] text-sm font-bold text-[#78a93f]">0{index + 1}</span>
                  <h2 className="section-title-green mt-4 text-xl">{area.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{area.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#333741] px-5 py-14 text-white md:px-10 md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-extrabold md:text-4xl">Work with our team</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 md:text-base">Tell us what you need and we&apos;ll connect you with the right electrical specialist.</p>
            </div>
            <Link href="/contact" className="corporate-button corporate-button-green w-fit">Get in touch</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
