"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAssessmentStore } from "@/store/useAssessmentStore"
import { ProcessingLoader } from "@/components/assessment/ProcessingLoader"

export default function CalculatingPage() {
  const router = useRouter()
  const { profile, setCompleted } = useAssessmentStore()

  useEffect(() => {
    if (!profile.childName) {
      router.replace("/assessment/start")
    }
  }, [profile, router])

  const handleComplete = () => {
    setCompleted(true)
    // Placeholder route for the next phase
    router.push("/report/demo")
  }

  if (!profile.childName) return null

  return (
    <ProcessingLoader childName={profile.childName} onComplete={handleComplete} />
  )
}
