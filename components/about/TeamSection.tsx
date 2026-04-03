import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionLabel from '@/components/ui/SectionLabel'
import { TEAM_MEMBERS } from '@/lib/constants'

export default function TeamSection() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <AnimatedSection className="text-center mb-16">
          <SectionLabel className="mb-4">The Team</SectionLabel>
          <h2 className="font-serif text-display-lg text-ink text-balance">
            Senior Operators. Every Account.
          </h2>
          <p className="font-sans text-base text-stone leading-relaxed max-w-2xl mx-auto mt-4">
            No juniors. No account managers reading from a playbook. You work directly with experienced operators who have built and scaled their own brands.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* [TODO: replace Unsplash portrait placeholders with real team photos] */}
          {TEAM_MEMBERS.map((member, i) => (
            <AnimatedSection key={member.name} delay={i * 0.1}>
              <div className="text-center group">
                <div className="relative w-32 h-32 mx-auto mb-5 rounded-full overflow-hidden bg-cream border-2 border-border">
                  <Image
                    src={`https://images.unsplash.com/photo-${member.unsplashId}?w=256&h=256&q=80&fit=crop&crop=face`}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <h3 className="font-serif text-lg text-ink mb-1">{member.name}</h3>
                <p className="font-sans text-sm text-stone tracking-wide">{member.role}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
