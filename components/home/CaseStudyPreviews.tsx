import Image from 'next/image'
import Link from 'next/link'
import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { CASE_STUDIES } from '@/lib/constants'

export default function CaseStudyPreviews() {
  const previews = CASE_STUDIES.slice(0, 3)

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <AnimatedSection className="mb-16">
          <div className="relative overflow-hidden rounded-card">
            {/* Hiker background */}
            <Image
              src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1600&q=80"
              alt="Hiker ascending a mountain ridge at sunrise"
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-navy/70" />

            {/* Growth chart overlay */}
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 600 240"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E8A23D" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#E8A23D" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Area under the climbing growth line */}
              <path
                d="M0 220 L100 190 L200 200 L300 140 L400 150 L500 80 L600 30 L600 240 L0 240 Z"
                fill="url(#growthFill)"
              />
              {/* Growth line itself */}
              <path
                d="M0 220 L100 190 L200 200 L300 140 L400 150 L500 80 L600 30"
                stroke="#E8A23D"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Content */}
            <div className="relative z-10 text-center px-6 py-20 lg:py-24">
              <SectionLabel light className="mb-4">Proof of the Climb</SectionLabel>
              <h2 className="font-serif text-display-lg text-white text-balance">
                Results That Speak For Themselves.
              </h2>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {previews.map((study, i) => (
            <AnimatedSection key={study.id} delay={i * 0.1}>
              <Link
                href={`/case-studies#${study.id}`}
                className="group block rounded-card border border-border shadow-card overflow-hidden hover:shadow-card-hover transition-shadow duration-200"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-navy">
                  <Image
                    src={`https://images.unsplash.com/photo-${study.unsplashId}?w=600&q=80`}
                    alt={study.headline}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-navy/40" />
                  {/* Metrics badge */}
                  <div className="absolute top-4 left-4">
                    <span className="font-sans text-xs font-semibold uppercase tracking-widest text-white bg-amber/90 px-2.5 py-1 rounded-btn">
                      {study.label}
                    </span>
                  </div>
                  {/* Key result overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="font-serif text-xl text-white leading-tight">
                      {study.metrics[0].value}
                    </div>
                    <div className="font-sans text-xs text-white/70">{study.metrics[0].label}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 bg-white">
                  <h3 className="font-serif text-lg text-ink leading-snug mb-2 group-hover:text-amber transition-colors">
                    {study.headline}
                  </h3>
                  <p className="font-sans text-sm text-stone leading-relaxed">
                    {study.result}
                  </p>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Button href="/case-studies" variant="secondary" arrow>
            View All Case Studies
          </Button>
        </AnimatedSection>
      </div>
    </section>
  )
}
