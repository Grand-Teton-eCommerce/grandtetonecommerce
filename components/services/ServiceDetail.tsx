import AnimatedSection from '@/components/ui/AnimatedSection'
import type { Service } from '@/lib/types'

interface ServiceDetailProps {
  service: Service
  index: number
}

export default function ServiceDetail({ service, index }: ServiceDetailProps) {
  const isEven = index % 2 === 0

  return (
    <div
      id={service.href.split('#')[1]}
      className={`py-20 lg:py-28 ${isEven ? 'bg-cream' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start ${
          isEven ? '' : 'lg:flex-row-reverse'
        }`}>

          {/* Left content */}
          <AnimatedSection className={isEven ? '' : 'lg:order-2'}>
            <span className="font-sans text-label font-semibold uppercase tracking-widest text-amber mb-4 block">
              {String(index + 1).padStart(2, '0')} / {service.title}
            </span>
            <h2 className="font-serif text-display-lg text-ink text-balance mb-6">
              {service.tagline}
            </h2>
            <p className="font-sans text-base text-ink/70 leading-relaxed mb-8">
              {service.description}
            </p>

            {/* CRO note */}
            {service.icon === 'funnel' && (
              <div className="bg-amber/10 border border-amber/20 rounded-card p-4 mb-6">
                <p className="font-sans text-sm text-amber font-medium">
                  Note: CRO is available as an add-on to Paid Media or Email &amp; SMS engagements.
                </p>
              </div>
            )}
          </AnimatedSection>

          {/* Right: Included items */}
          <AnimatedSection delay={0.15} className={isEven ? '' : 'lg:order-1'}>
            <div className="bg-navy rounded-card p-8 lg:p-10">
              <h3 className="font-sans text-label font-semibold uppercase tracking-widest text-amber mb-6">
                What&apos;s Included
              </h3>
              <ul className="space-y-4">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber/20 flex items-center justify-center mt-0.5">
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none" className="text-amber">
                        <path d="M1 4l2.5 2.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <span className="font-sans text-sm text-white/80 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

        </div>
      </div>
    </div>
  )
}
