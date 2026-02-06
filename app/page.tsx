import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { TimelineSection } from "@/components/timeline-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { WritingSection } from "@/components/writing-section"
import { BentoGrid } from "@/components/bento-grid"
import { Footer } from "@/components/footer"
import { ParticleField } from "@/components/particle-field"
import { ActivitiesSection } from "@/components/activities-section"

function SectionDivider() {
  return (
    <div className="mx-auto max-w-6xl px-4 md:px-8 lg:px-16">
      <div className="section-divider" />
    </div>
  )
}

export default function Page() {
  return (
    <main className="relative z-10 overflow-x-hidden">
      <ParticleField />
      <HeroSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <TimelineSection />
      <SectionDivider />
      <ActivitiesSection />
      <SectionDivider />
      <PortfolioSection />
      <SectionDivider />
      <WritingSection />
      <SectionDivider />
      <BentoGrid />
      <SectionDivider />
      <Footer />
    </main>
  )
}
