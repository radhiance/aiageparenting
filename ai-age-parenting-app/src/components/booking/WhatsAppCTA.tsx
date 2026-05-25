"use client";

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { useAssessmentStore } from "@/store/useAssessmentStore"
import { generateWhatsAppLink } from "@/lib/whatsapp"
import { generateReportData } from "@/lib/scoringEngine"
import { analytics } from "@/lib/analytics"
import { useEffect, useState } from "react"

export function WhatsAppCTA({ className }: { className?: string }) {
  const { profile, quizAnswers } = useAssessmentStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])
  
  const handleWhatsAppClick = () => {
    analytics.trackWhatsAppClick()
    const report = generateReportData(quizAnswers)
    const link = generateWhatsAppLink(profile, report.overallStatus)
    window.open(link, '_blank')
  }

  if (!mounted) return null;

  return (
    <Button 
      onClick={handleWhatsAppClick} 
      className={`w-full bg-[#25D366] hover:bg-[#128C7E] text-white flex items-center justify-center gap-2 ${className}`}
      size="lg"
    >
      <MessageCircle className="w-5 h-5" />
      Connect via WhatsApp Instantly
    </Button>
  )
}
