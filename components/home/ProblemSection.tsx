import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'

export default function ProblemSection() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Headline */}
          <AnimatedSection>
            <SectionLabel className="mb-6">The Climb</SectionLabel>
            <h2 className="font-serif text-display-lg text-ink text-balance leading-tight">
              Every Brand Hits a Wall. Most Don&apos;t Know Why.
            </h2>
          </AnimatedSection>

          {/* Right: Body copy */}
          <AnimatedSection delay={0.15}>
            <div className="space-y-5 font-sans text-base md:text-lg text-ink/70 leading-relaxed">
              <p>
                You&apos;ve been through it. The onboarding call with a senior strategist — and then the hand-off to someone who just started. The reports full of vanity metrics. The retainers that stay the same whether results go up or down.
              </p>
              <p>
                Grand Teton was built as the alternative. We stay small by design. Every client works directly with experienced operators. And we only take on clients we know we can help.
              </p>
            </div>
            <div className="mt-8">
              <Button href="/about" variant="secondary" arrow>
                Learn How We Work
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
