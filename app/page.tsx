import { HeroSection } from '@/components/ui/HeroSection'
import { ReelSection } from '@/components/ui/ReelSection'
import { MarqueeBand } from '@/components/ui/MarqueeBand'
import { PhilosophySection } from '@/components/ui/PhilosophySection'
import { CapabilitiesSection } from '@/components/ui/CapabilitiesSection'
import { CtaSection } from '@/components/ui/CtaSection'
import { Footer } from '@/components/layout/Footer'
import { projects } from '@/lib/data'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeBand />
      <ReelSection projects={projects} />
      <PhilosophySection />
      <CapabilitiesSection />
      <CtaSection />
      <Footer />
    </>
  )
}
