"use client"

import { motion } from "framer-motion"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ReportData } from "@/lib/scoringEngine"

export function RadarChartCard({ data }: { data: ReportData }) {
  const chartData = [
    { subject: 'Curiosity', A: data.scores.curiosity.normalized, fullMark: 100 },
    { subject: 'Critical Thinking', A: data.scores.criticalThinking.normalized, fullMark: 100 },
    { subject: 'Creativity', A: data.scores.creativity.normalized, fullMark: 100 },
    { subject: 'Communication', A: data.scores.communication.normalized, fullMark: 100 },
    { subject: 'Compassion', A: data.scores.compassion.normalized, fullMark: 100 },
  ]

  return (
    <Card className="overflow-hidden border-gray-100 shadow-sm">
      <CardHeader className="bg-muted/30 pb-4 border-b border-gray-100">
        <CardTitle className="text-center text-primary text-xl">The 5 Cs Developmental Profile</CardTitle>
      </CardHeader>
      <CardContent className="pt-6 pb-2">
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
              <PolarGrid stroke="#E2E8F0" />
              <PolarAngleAxis 
                dataKey="subject" 
                tick={{ fill: '#475569', fontSize: 11, fontWeight: 600 }} 
              />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                name="Child"
                dataKey="A"
                stroke="#F97316"
                strokeWidth={2}
                fill="#F97316"
                fillOpacity={0.3}
                isAnimationActive={true}
                animationDuration={1500}
                animationEasing="ease-out"
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
