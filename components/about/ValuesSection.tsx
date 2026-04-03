import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionLabel from '@/components/ui/SectionLabel'
import { VALUES } from '@/lib/constants'

export default function ValuesSection() {
  return (
    <section className="bg-navy py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <AnimatedSection className="text-center mb-16">
          <SectionLabel light className="mb-4">Core Values</SectionLabel>
          <h2 className="font-serif text-display-lg text-white text-balance">
            How We Operate.
          </h2>
        </AnimatedSection>

        <div className="space-y-4 max-w-3xl mx-auto">
          {VALUES.map((value, i) => (
            <AnimatedSection key={value.number} delay={i * 0.08}>
              <div className="border border-white/10 rounded-card p-6 lg:p-8 flex gap-6 items-start bg-pine/20">
                <span className="font-sans text-label font-semibold text-amber flex-shrink-0 pt-1">
                  {value.number}
                </span>
                <div>
                  <h3 className="font-serif text-xl text-white mb-2">{value.title}</h3>
                  <p className="font-sans text-sm text-white/60 leading-relaxed">{value.body}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
