import { HashScrollHandler } from "@/components/hash-scroll-handler"
import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { StatsBar } from "@/components/stats-bar"
import { BrandSection } from "@/components/brand-section"
import { CollectionsSection } from "@/components/collections-section"
import { SustainabilitySection } from "@/components/sustainability-section"
import { CareersSection } from "@/components/careers-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <HashScrollHandler />
      <SiteHeader />
      <main>
        <HeroSection />
        <StatsBar />
        <BrandSection />
        <CollectionsSection />
        <SustainabilitySection />
        <CareersSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
