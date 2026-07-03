import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionLabel from '@/components/ui/SectionLabel'
import CardHover from '@/components/ui/CardHover'
import Button from '@/components/ui/Button'
import { SERVICES } from '@/lib/constants'
import Link from 'next/link'

const icons: Record<string, React.ReactNode> = {
  target: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber">
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="6"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  mail: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  ),
  funnel: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber">
      <path d="M3 4h18l-7 8.5V19l-4 2v-8.5L3 4z"/>
    </svg>
  ),
}

export default function ServicesOverview() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <AnimatedSection className="text-center mb-16">
          <SectionLabel className="mb-4">Our Services</SectionLabel>
          <h2 className="font-serif text-display-lg text-ink text-balance">
            Three Routes to Revenue. We&apos;ve Mapped All of Them.
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 0.1}>
              <CardHover className="h-full flex flex-col">
                <div className="mb-5 p-3 bg-cream rounded-card w-fit">
                  {icons[service.icon]}
                </div>
                <h3 className="font-serif text-display-md text-ink mb-3">
                  {service.title}
                </h3>
                <p className="font-sans text-sm text-stone leading-relaxed flex-1 mb-6">
                  {service.description.split('.')[0] + '.'}
                </p>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-amber hover:text-navy transition-colors group"
                >
                  Learn more
                  <span className="group-hover:translate-x-1 transition-transform duration-150">→</span>
                </Link>
              </CardHover>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Button href="/services" variant="secondary" arrow>
            Learn more about our services
          </Button>
        </AnimatedSection>
      </div>
    </section>
  )
}
