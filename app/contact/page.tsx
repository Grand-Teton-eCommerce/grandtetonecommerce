import type { Metadata } from 'next'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionLabel from '@/components/ui/SectionLabel'
import ContactForm from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: 'Book a Discovery Call',
  description:
    "Book a free 30-minute discovery call with David Love. No pitch, no pressure. We'll tell you honestly if Grand Teton E-Commerce is the right fit for your Shopify brand.",
}

const expectations = [
  '30-minute call with David',
  'No pitch, no pressure',
  "We'll tell you honestly if we're the right fit",
  'If we move forward, you receive a custom proposal within 5 business days',
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1542224542-39a5f7d3a11a?w=1920&q=80"
          alt="Lone mountain lake at dawn, misty"
          fill
          priority
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 lg:pb-28">
          <AnimatedSection>
            <SectionLabel light className="mb-4">Let&apos;s Talk</SectionLabel>
            <h1 className="font-serif text-display-xl text-white text-balance max-w-3xl mb-4">
              Let&apos;s Talk About Your Brand.
            </h1>
            <p className="font-sans text-lg text-white/80 max-w-xl leading-relaxed">
              We work with a small number of Shopify brands at a time. If you think we might be a fit, let&apos;s find out.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

            {/* Sidebar: What to expect */}
            <AnimatedSection className="order-2 lg:order-1">
              <SectionLabel className="mb-6">What to Expect</SectionLabel>
              <h2 className="font-serif text-display-md text-ink mb-8 text-balance">
                A Real Conversation. No Fluff.
              </h2>

              <ul className="space-y-4 mb-12">
                {expectations.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber/15 flex items-center justify-center mt-0.5">
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none" className="text-amber">
                        <path d="M1 4l2.5 2.5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <span className="font-sans text-base text-ink/75 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Trust section */}
              <div className="border-t border-border pt-8">
                <p className="font-sans text-sm font-semibold uppercase tracking-widest text-stone mb-4">
                  Our Promise
                </p>
                <p className="font-sans text-base text-ink/70 leading-relaxed">
                  We only take on clients we believe we can genuinely help. If we&apos;re not the right fit, we&apos;ll tell you — and often point you in a better direction.
                </p>
              </div>
            </AnimatedSection>

            {/* Form */}
            <AnimatedSection delay={0.15} className="order-1 lg:order-2">
              <div className="bg-white rounded-card border border-border shadow-card p-8 lg:p-10">
                <h2 className="font-serif text-display-md text-ink mb-8">
                  Request a Discovery Call
                </h2>
                <ContactForm />
              </div>
            </AnimatedSection>

          </div>
        </div>
      </section>
    </>
  )
}
