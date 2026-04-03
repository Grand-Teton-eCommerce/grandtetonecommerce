import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import type { CaseStudy } from '@/lib/types'

interface CaseStudyCardProps {
  study: CaseStudy
  index: number
}

export default function CaseStudyCard({ study, index }: CaseStudyCardProps) {
  const isEven = index % 2 === 0

  return (
    <div
      id={study.id}
      className={`py-20 lg:py-28 ${isEven ? 'bg-cream' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>

          {/* Image */}
          <AnimatedSection className={isEven ? '' : 'lg:order-2'}>
            <div className="relative rounded-card overflow-hidden aspect-[4/3] shadow-card-hover">
              <Image
                src={`https://images.unsplash.com/photo-${study.unsplashId}?w=800&q=80`}
                alt={study.headline}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Metrics overlay */}
              <div className="absolute inset-0 bg-navy/50" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="flex gap-6 flex-wrap">
                  {study.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-serif text-2xl lg:text-3xl text-white">{m.value}</div>
                      <div className="font-sans text-xs text-white/60 mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Label badge */}
              <div className="absolute top-6 left-6">
                <span className="font-sans text-xs font-semibold uppercase tracking-widest text-white bg-amber px-3 py-1.5 rounded-btn">
                  {study.label}
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection delay={0.15} className={isEven ? '' : 'lg:order-1'}>
            <span className="font-sans text-label font-semibold uppercase tracking-widest text-amber mb-4 block">
              {String(index + 1).padStart(2, '0')} / Case Study
            </span>
            <h2 className="font-serif text-display-lg text-ink text-balance mb-4">
              {study.headline}
            </h2>
            <p className="font-sans text-base text-ink/70 leading-relaxed mb-6">
              {study.story}
            </p>

            {/* Tactics */}
            <div>
              <h3 className="font-sans text-label font-semibold uppercase tracking-widest text-stone mb-3">
                Key Tactics
              </h3>
              <div className="flex flex-wrap gap-2">
                {study.tactics.map((tactic) => (
                  <span
                    key={tactic}
                    className="font-sans text-xs font-medium text-navy border border-border bg-white px-3 py-1 rounded-btn"
                  >
                    {tactic}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  )
}
