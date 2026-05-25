import { ShieldAlert, Sparkles, TrendingUp, AlertCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Classification } from "@/lib/scoringEngine"

interface StatusHeroProps {
  childName: string
  overallStatus: Classification
}

export function StatusHeroCard({ childName, overallStatus }: StatusHeroProps) {
  let bgColor = "bg-primary"
  let icon = <Sparkles className="w-8 h-8 text-white" />
  let message = ""

  switch (overallStatus) {
    case 'Strong Foundation':
      bgColor = "bg-emerald-600"
      message = `${childName} is showing excellent progress. Let's look at how to push them even further.`
      break
    case 'Growth Opportunity':
      bgColor = "bg-primary"
      message = `${childName} has a solid base, but there are specific behavioral blockers we need to address.`
      break
    case 'Development Risk':
      bgColor = "bg-amber-500"
      icon = <TrendingUp className="w-8 h-8 text-white" />
      message = `We have identified key areas where ${childName} needs targeted support to catch up.`
      break
    case 'Immediate Growth Focus':
      bgColor = "bg-rose-500"
      icon = <AlertCircle className="w-8 h-8 text-white" />
      message = `Crucial developmental windows are open. ${childName} requires immediate changes in daily routines.`
      break
  }

  return (
    <Card className={`overflow-hidden border-0 shadow-lg text-white ${bgColor}`}>
      <CardContent className="p-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
            {icon}
          </div>
          <div>
            <p className="text-white/80 text-sm font-bold uppercase tracking-wider mb-1">Overall Status</p>
            <h2 className="text-2xl font-heading font-bold">{overallStatus}</h2>
          </div>
        </div>
        <p className="text-lg text-white/90 leading-relaxed font-medium">
          {message}
        </p>
      </CardContent>
    </Card>
  )
}
