import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionLabel from '@/components/ui/SectionLabel'
import { PILLARS } from '@/lib/constants'

export default function WhyGrandTeton() {
  return (
    <section className="bg-navy py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <AnimatedSection className="text-center mb-16">
          <SectionLabel light className="mb-4">Why Grand Teton</SectionLabel>
          <h2 className="font-serif text-display-lg text-white text-balance">
            We&apos;ve Made the Climb. We Know What It Takes.
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
          {PILLARS.map((pillar, i) => (
            <AnimatedSection key={pillar.title} delay={i * 0.1}>
              <div className="bg-pine/40 border border-white/10 rounded-card p-8 h-full">
                <div className="font-sans text-label font-semibold uppercase tracking-widest text-amber mb-3">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-serif text-display-md text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="font-sans text-sm text-white/60 leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
