import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import SocialProofBar from '@/components/home/SocialProofBar'
import ProblemSection from '@/components/home/ProblemSection'
import ServicesOverview from '@/components/home/ServicesOverview'
import CaseStudyPreviews from '@/components/home/CaseStudyPreviews'
import WhyGrandTeton from '@/components/home/WhyGrandTeton'
import BottomCTA from '@/components/home/BottomCTA'

export const metadata: Metadata = {
  title: 'Grand Teton E-Commerce | Focus. Reliability. Scale.',
  description:
    'A focused ecommerce micro-agency helping Shopify brands scale with disciplined strategy and reliable execution. No bloat. No hand-offs. No shortcuts.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SocialProofBar />
      <ProblemSection />
      <ServicesOverview />
      <CaseStudyPreviews />
      <WhyGrandTeton />
      <BottomCTA />
    </>
  )
}
