import { createFileRoute } from '@tanstack/react-router'
import HeroSection from '@/components/landing/HeroSection'
import MissionSection from '@/components/landing/MissionSection'
import FeaturesSection from '@/components/landing/FeaturesSection'
import TechStackSection from '@/components/landing/TechStackSection'
import FooterSection from '@/components/landing/FooterSection'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  return (
    <main className="relative">
      <HeroSection />
      <MissionSection />
      <FeaturesSection />
      <TechStackSection />
      <FooterSection />
    </main>
  )
}
