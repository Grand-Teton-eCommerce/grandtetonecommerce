import type { Metadata } from 'next'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import TeamSection from '@/components/about/TeamSection'
import ValuesSection from '@/components/about/ValuesSection'

export const metadata: Metadata = {
  title: 'About',
  description:
    "Grand Teton E-Commerce was built out of real operating experience. David Love has been building and marketing ecommerce brands since 2018, including as a part-owner of two Shopify brands.",
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80"
          alt="Alpine meadow with Grand Teton peaks at golden hour"
          fill
          priority
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 lg:pb-28">
          <AnimatedSection>
            <SectionLabel light className="mb-4">About Us</SectionLabel>
            <h1 className="font-serif text-display-xl text-white text-balance max-w-3xl">
              We&apos;ve Been In Your Shoes.
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Intro + David's Story */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

            <AnimatedSection>
              <SectionLabel className="mb-6">Our Story</SectionLabel>
              <h2 className="font-serif text-display-lg text-ink text-balance mb-8">
                Built From Real Operating Experience.
              </h2>
              <div className="space-y-5 font-sans text-base text-ink/70 leading-relaxed">
                <p>
                  Grand Teton E-Commerce was built out of real operating experience — not a marketing playbook. David Love has been building and marketing ecommerce brands since 2018, including as a part-owner of two Shopify brands. That means when we talk about scaling a brand, we&apos;re not guessing.
                </p>
                <p>
                  David founded Love Your Marketing in 2021 after years of hands-on ecommerce work. Grand Teton was created to formalize a focused, disciplined approach to agency work — one that rejects the bloated agency model in favor of something smaller, sharper, and more accountable.
                </p>
                <p>
                  Based in East Idaho, Grand Teton serves Shopify brands nationally. We are not a local agency. We are a specialized growth partner that happens to be based in one of the most beautiful places in the country.
                </p>
              </div>
              <div className="mt-8">
                <Button href="/contact" arrow>
                  Work With Us
                </Button>
              </div>
            </AnimatedSection>

            {/* Sidebar stats */}
            <AnimatedSection delay={0.15} className="flex flex-col justify-center">
              <div className="space-y-8">
                {[
                  { value: '2018', label: 'Year we started building ecommerce brands' },
                  { value: '2021', label: 'Year Grand Teton was founded' },
                  { value: '2', label: 'Shopify brands we own and operate — real skin in the game' },
                  { value: '7+', label: 'Active client brands we grow monthly' },
                ].map((stat) => (
                  <div key={stat.value} className="flex gap-6 items-start border-l-2 border-amber pl-6">
                    <div>
                      <div className="font-serif text-3xl text-ink mb-1">{stat.value}</div>
                      <div className="font-sans text-sm text-stone leading-relaxed">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Team */}
      <TeamSection />

      {/* Values */}
      <ValuesSection />

      {/* Bottom CTA */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <AnimatedSection>
            <SectionLabel className="mb-4">Get Started</SectionLabel>
            <h2 className="font-serif text-display-lg text-ink text-balance mb-6">
              Ready to Talk?
            </h2>
            <p className="font-sans text-base text-stone leading-relaxed mb-8">
              We work with a small number of Shopify brands at a time. If you think we might be a fit, let&apos;s find out.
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
