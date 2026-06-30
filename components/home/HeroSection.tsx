'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] },
})

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
        alt="Grand Teton mountain range reflected in Jenny Lake"
        fill
        priority
        quality={85}
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-hero-overlay" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.p
          {...fadeUp(0)}
          className="font-sans text-label font-semibold uppercase tracking-widest text-amber mb-6"
        >
          Shopify Growth Partner
        </motion.p>

        <motion.h1
          {...fadeUp(0.15)}
          className="font-serif text-display-xl text-white text-balance mb-6 max-w-4xl mx-auto"
        >
          We Know the Route.
        </motion.h1>

        <motion.p
          {...fadeUp(0.3)}
          className="font-sans text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto mb-10"
        >
          Scaling a Shopify brand is hard. The terrain is steep, the path isn&apos;t obvious, and most agencies hand you a map they&apos;ve never walked. We&apos;ve made the climb — and we know the way up.
        </motion.p>

        <motion.div
          {...fadeUp(0.45)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button href="/contact" size="lg" arrow>
            Book a Discovery Call
          </Button>
          <Button href="/case-studies" variant="secondary" size="lg" arrow
            className="border-white/50 text-white hover:bg-white hover:text-navy"
          >
            See Our Work
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 border border-white/30 rounded-full flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
