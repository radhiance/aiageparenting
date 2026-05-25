import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, BrainCircuit, Lightbulb, MessageCircle, Heart, Smartphone, Users } from "lucide-react"
import { ReportData } from "@/lib/scoringEngine"
import { generateInsight, generateBehavioralInsight, getRecommendations } from "@/lib/reportInsights"

const iconMap = {
  curiosity: Search,
  criticalThinking: BrainCircuit,
  creativity: Lightbulb,
  communication: MessageCircle,
  compassion: Heart
}

const colorMap = {
  'Strong Foundation': 'success',
  'Growth Opportunity': 'secondary',
  'Development Risk': 'warning',
  'Immediate Growth Focus': 'destructive'
} as const

export function CategoryInsightCards({ data }: { data: ReportData }) {
  const categories = Object.keys(data.scores) as (keyof typeof data.scores)[]

  return (
    <div className="space-y-4">
      <h3 className="font-heading text-2xl font-bold text-primary mb-6">Detailed Insights</h3>
      {categories.map((cat) => {
        const score = data.scores[cat]
        const Icon = iconMap[cat]
        const text = generateInsight(cat, score)
        const badgeVariant = colorMap[score.classification]
        const title = cat.replace(/([A-Z])/g, ' $1').trim().replace(/^\w/, c => c.toUpperCase())

        return (
          <Card key={cat} className="border-gray-100 overflow-hidden shadow-sm">
            <CardContent className="p-0">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-heading text-lg font-bold text-primary">{title}</h4>
                  </div>
                  <Badge variant={badgeVariant as any}>{score.classification}</Badge>
                </div>
                <p className="text-text-muted leading-relaxed">{text}</p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

export function BehaviorInsightCards({ data }: { data: ReportData }) {
  const insights = generateBehavioralInsight(data.behaviors)
  
  return (
    <div className="space-y-4 mt-8">
      <h3 className="font-heading text-2xl font-bold text-primary mb-6">Behavioral Triggers</h3>
      
      <Card className="border-rose-100 bg-rose-50/30 overflow-hidden shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-rose-600" />
            </div>
            <h4 className="font-heading text-lg font-bold text-primary">Screen-Time Impact</h4>
          </div>
          <p className="text-text-muted leading-relaxed">{insights.screenTime}</p>
        </CardContent>
      </Card>

      <Card className="border-emerald-100 bg-emerald-50/30 overflow-hidden shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
              <Users className="w-5 h-5 text-emerald-600" />
            </div>
            <h4 className="font-heading text-lg font-bold text-primary">Emotional Bond</h4>
          </div>
          <p className="text-text-muted leading-relaxed">{insights.bond}</p>
        </CardContent>
      </Card>
    </div>
  )
}

export function RecommendationList({ weakCategories }: { weakCategories: string[] }) {
  const recs = getRecommendations(weakCategories)
  
  if (recs.length === 0) return null

  return (
    <div className="mt-8 bg-primary text-white rounded-3xl p-8 shadow-xl">
      <h3 className="font-heading text-2xl font-bold mb-6">Your Action Plan</h3>
      <ul className="space-y-4">
        {recs.map((rec, idx) => (
          <li key={idx} className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cta flex items-center justify-center text-sm font-bold mt-0.5">
              {idx + 1}
            </div>
            <p className="leading-relaxed text-white/90">{rec}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
