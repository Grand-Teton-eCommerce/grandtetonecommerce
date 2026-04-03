import type { Metadata } from 'next'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import ServiceDetail from '@/components/services/ServiceDetail'
import { SERVICES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Three focused services where we have deep, battle-tested experience: Paid Media (Meta), Email & SMS Marketing, and Conversion Rate Optimization.',
}

const howWeWork = [
  'Direct access to senior operators — no account managers',
  'Clear scope of work and deliverables',
  'Weekly check-ins and async communication',
  'Monthly reporting tied to revenue outcomes',
  'No lock-in contracts beyond initial term',
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80"
          alt="Dense pine forest with mountain backdrop"
          fill
          priority
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 lg:pb-28">
          <AnimatedSection>
            <SectionLabel light className="mb-4">Our Services</SectionLabel>
            <h1 className="font-serif text-display-xl text-white text-balance max-w-3xl mb-6">
              Focused Services. Proven Results.
            </h1>
            <p className="font-sans text-lg text-white/80 max-w-2xl leading-relaxed">
              We don&apos;t offer everything. We offer three services where we have deep, battle-tested experience — and where our work directly impacts your revenue.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Service details */}
      {SERVICES.map((service, i) => (
        <ServiceDetail key={service.title} service={service} index={i} />
      ))}

      {/* How We Work */}
      <section className="bg-navy py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <SectionLabel light className="mb-4">Every Engagement</SectionLabel>
            <h2 className="font-serif text-display-lg text-white text-balance">
              How We Work.
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <ul className="space-y-4">
              {howWeWork.map((item, i) => (
                <li key={i} className="flex items-start gap-4 border-b border-white/10 pb-4 last:border-0">
                  <span className="font-sans text-label font-semibold text-amber flex-shrink-0 pt-0.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-sans text-base text-white/75 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <AnimatedSection>
            <SectionLabel className="mb-4">Next Step</SectionLabel>
            <h2 className="font-serif text-display-lg text-ink text-balance mb-6">
              Ready to See What&apos;s Possible?
            </h2>
            <p className="font-sans text-base text-stone leading-relaxed mb-8">
              Book a 30-minute call with David. No pitch, no pressure. We&apos;ll tell you honestly if we&apos;re the right fit.
            </p>
            <Button href="/contact" size="lg" arrow>
              Book a Discovery Call
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
