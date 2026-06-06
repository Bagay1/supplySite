import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { HeroSection } from "@/components/sections/HeroSection"
import { PainSection } from "@/components/sections/PainSection"
import { SolutionSection } from "@/components/sections/SolutionSection"
import { SeoSection } from "@/components/sections/SeoSection"
import { ProcessSection } from "@/components/sections/ProcessSection"
import { StepsSection } from "@/components/sections/StepsSection"
import { PlanFactSection } from "@/components/sections/PlanFactSection"
import { AnalyticsSection } from "@/components/sections/AnalyticsSection"
import { FeaturesSection } from "@/components/sections/FeaturesSection"
import { RolesSection } from "@/components/sections/RolesSection"
import { StatsSection } from "@/components/sections/StatsSection"
import { StartSection } from "@/components/sections/StartSection"
import { FaqSection } from "@/components/sections/FaqSection"
import { CtaSection } from "@/components/sections/CtaSection"
import { ContactsSection } from "@/components/sections/ContactsSection"

function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PainSection />
        <SolutionSection />
        <SeoSection />
        <ProcessSection />
        <StepsSection />
        <PlanFactSection />
        <AnalyticsSection />
        <FeaturesSection />
        <RolesSection />
        <StatsSection />
        <StartSection />
        <FaqSection />
        <CtaSection />
        <ContactsSection />
      </main>
      <Footer />
    </>
  )
}

export default App
