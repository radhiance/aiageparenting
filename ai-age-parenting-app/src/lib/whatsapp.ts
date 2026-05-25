import { ProfileData } from "@/store/useAssessmentStore"
import { Classification } from "@/lib/scoringEngine"

export function generateWhatsAppLink(profile: ProfileData, status: Classification): string {
  // Configurable via environment variables
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^0-9]/g, '') || "919876543210"
  
  const text = `Hi, I completed the AI Age Parenting assessment.

Parent Name: ${profile.parentName}
Child Name: ${profile.childName}
Age: ${profile.childAge}
Assessment Result: ${status}

I’d like to claim my free child readiness consultation.`

  const encodedText = encodeURIComponent(text)
  return `https://wa.me/${phone}?text=${encodedText}`
}
