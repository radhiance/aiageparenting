"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import dynamic from "next/dynamic"
import { useAssessmentStore } from "@/store/useAssessmentStore"
import { generateReportData, ReportData } from "@/lib/scoringEngine"
import { StatusHeroCard } from "@/components/report/StatusHeroCard"
import { CategoryInsightCards, BehaviorInsightCards, RecommendationList } from "@/components/report/InsightCards"
import { InlineCTA, StickyReportCTA } from "@/components/report/ReportCTAs"
import { analytics } from "@/lib/analytics"
import { Loader2 } from "lucide-react"

// Lazy load the heavy chart component
const RadarChartCard = dynamic(() => import("@/components/report/RadarChartCard").then(mod => mod.RadarChartCard), {
  ssr: false,
  loading: () => (
    <div className="w-full h-64 flex items-center justify-center bg-gray-50 rounded-2xl border border-gray-100">
      <Loader2 className="w-8 h-8 animate-spin text-primary opacity-50" />
    </div>
  )
})

export default function ReportDemoPage() {
  const router = useRouter()
  const { profile, quizAnswers, isCompleted } = useAssessmentStore()
  const [reportData, setReportData] = useState<ReportData | null>(null)

  useEffect(() => {
    // Error state handling: if user navigated here directly without finishing
    if (!isCompleted || !profile.childName || Object.keys(quizAnswers).length < 18) {
      router.replace("/assessment/start")
      return
    }

    const data = generateReportData(quizAnswers)
    setReportData(data)
    analytics.trackReportViewed(data.overallStatus)
  }, [isCompleted, profile, quizAnswers, router])

  if (!reportData) return null

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 py-6 sticky top-0 z-40">
        <div className="container max-w-2xl mx-auto px-6">
          <h1 className="font-heading font-bold text-2xl text-primary">
            {profile.childName}'s Development Snapshot
          </h1>
          <p className="text-sm text-text-muted mt-1">Based on the AI Age 5 Cs framework</p>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 sm:px-6 pt-8 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <StatusHeroCard childName={profile.childName} overallStatus={reportData.overallStatus} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <RadarChartCard data={reportData} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <CategoryInsightCards data={reportData} />
        </motion.div>

        <InlineCTA />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <BehaviorInsightCards data={reportData} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <RecommendationList weakCategories={reportData.weakestCategories} />
        </motion.div>
      </main>

      <StickyReportCTA />
    </div>
  )
}
