"use client"

import { motion } from "framer-motion"
import { Search, BrainCircuit, Lightbulb, MessageCircle, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const the5Cs = [
  {
    title: "Curiosity",
    desc: "The drive to explore and understand the unknown, beyond just passive consumption.",
    icon: Search,
    color: "text-amber-500",
    bg: "bg-amber-50"
  },
  {
    title: "Critical Thinking",
    desc: "The ability to solve complex problems and adapt when things don't go as planned.",
    icon: BrainCircuit,
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    title: "Creativity",
    desc: "Generating original ideas rather than just mimicking digital entertainment.",
    icon: Lightbulb,
    color: "text-purple-500",
    bg: "bg-purple-50"
  },
  {
    title: "Communication",
    desc: "Articulating complex emotions and thoughts clearly to others.",
    icon: MessageCircle,
    color: "text-emerald-500",
    bg: "bg-emerald-50"
  },
  {
    title: "Compassion",
    desc: "Understanding and sharing the feelings of others in a disconnected world.",
    icon: Heart,
    color: "text-rose-500",
    bg: "bg-rose-50"
  }
]

export function AiAgeSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
            What AI-Age Children Need
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Traditional learning often misses the behavioral pillars required to thrive. 
            Our assessment evaluates the 5 foundational "C"s.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {the5Cs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow border-gray-100">
                <CardContent className="p-8">
                  <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-6`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-primary mb-3">
                    {item.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
