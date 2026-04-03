import type { Metadata } from 'next'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import CaseStudyCard from '@/components/case-studies/CaseStudyCard'
import { CASE_STUDIES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    "We don't share projections. We share results. See how Grand Teton E-Commerce has driven 144% revenue increases, 25x ROI, and $26K/month in attributed revenue for Shopify brands.",
}

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=80"
          alt="Aerial view of Grand Teton range in snow"
          fill
          priority
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 lg:pb-28">
          <AnimatedSection>
            <SectionLabel light className="mb-4">Proof Over Promises</SectionLabel>
            <h1 className="font-serif text-display-xl text-white text-balance max-w-3xl mb-6">
              Results That Speak For Themselves.
            </h1>
            <p className="font-sans text-lg text-white/80 max-w-2xl leading-relaxed">
              We don&apos;t share projections. We share results. Here&apos;s what we&apos;ve built for brands like yours.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Aggregate metrics bar */}
      <section className="bg-pine py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { stat: '144%', label: 'Max Revenue Increase' },
              { stat: '25x', label: 'Email ROI Achieved' },
              { stat: '$26K/mo', label: 'Email Revenue Attributed' },
              { stat: '5x', label: 'Single-Season Growth' },
            ].map((item, i) => (
              <div key={i} className={`text-center ${i < 3 ? 'lg:border-r border-white/10' : ''}`}>
                <div className="font-serif text-3xl text-white mb-1">{item.stat}</div>
                <div className="font-sans text-xs text-stone tracking-wide">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case study cards */}
      {CASE_STUDIES.map((study, i) => (
        <CaseStudyCard key={study.id} study={study} index={i} />
      ))}

      {/* Bottom CTA */}
      <section className="bg-navy py-24 lg:py-32">
        <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <AnimatedSection>
            <SectionLabel light className="mb-4">Your Brand Next</SectionLabel>
            <h2 className="font-serif text-display-lg text-white text-balance mb-6">
              Ready to See What&apos;s Possible for Your Brand?
            </h2>
            <p className="font-sans text-base text-white/60 leading-relaxed mb-8">
              Every one of these results started with a single conversation. Book a discovery call and let&apos;s talk about yours.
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
