import { HeroSection } from "@/components/landing/Hero"
import { WhyMattersSection } from "@/components/landing/WhyMatters"
import { AiAgeSection } from "@/components/landing/AiAgeSection"
import { ScreenHabitsSection } from "@/components/landing/ScreenHabits"
import { SocialTrustSection } from "@/components/landing/SocialTrust"
import { FaqSection } from "@/components/landing/FaqSection"
import { FinalCtaSection } from "@/components/landing/FinalCta"

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background">
      <header className="absolute top-0 w-full z-50 py-6">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="font-heading font-bold text-xl text-primary tracking-tight">
            AI Age<span className="text-cta">Parenting</span>
          </div>
        </div>
      </header>

      <HeroSection />
      <WhyMattersSection />
      <AiAgeSection />
      <ScreenHabitsSection />
      <SocialTrustSection />
      <FaqSection />
      <FinalCtaSection />
      
      <footer className="bg-white py-8 border-t border-gray-100 text-center text-sm text-text-muted">
        <div className="container mx-auto px-6">
          <p>© {new Date().getFullYear()} AI Age Parenting. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
