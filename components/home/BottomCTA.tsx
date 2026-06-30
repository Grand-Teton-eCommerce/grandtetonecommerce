import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Button from '@/components/ui/Button'

export default function BottomCTA() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background */}
      <Image
        src="https://images.unsplash.com/photo-1543039264-d43a2f6cba61?w=1920&q=80"
        alt="Hiker on a mountain trail looking toward the summit"
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-navy/75" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <AnimatedSection>
          <p className="font-sans text-label font-semibold uppercase tracking-widest text-amber mb-6">
            Start the Climb
          </p>
          <h2 className="font-serif text-display-lg text-white text-balance mb-6">
            Ready to Move? We Know the Way.
          </h2>
          <p className="font-sans text-lg text-white/75 leading-relaxed mb-10">
            We work with a small number of Shopify brands at a time. If you&apos;re looking for a focused partner who knows the climb — let&apos;s talk.
          </p>
          <Button href="/contact" size="lg" arrow className="shadow-lg">
            Book a Free Discovery Call
          </Button>
        </AnimatedSection>
      </div>
    </section>
  )
}
