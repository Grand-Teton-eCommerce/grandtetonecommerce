import { SOCIAL_PROOF } from '@/lib/constants'

export default function SocialProofBar() {
  return (
    <section className="bg-pine">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SOCIAL_PROOF.map((item, i) => (
            <div
              key={i}
              className={`text-center ${i < SOCIAL_PROOF.length - 1 ? 'lg:border-r border-white/10' : ''}`}
            >
              <div className="font-serif text-2xl md:text-3xl text-white font-normal leading-tight mb-1">
                {item.stat}
              </div>
              <div className="font-sans text-xs text-stone tracking-wide">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
