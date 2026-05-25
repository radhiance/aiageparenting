"use client"

import { motion } from "framer-motion"
import { ShieldCheck, Target, HeartHandshake } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 lg:pt-32 lg:pb-24">
      {/* Abstract Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cta/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center rounded-full bg-white px-4 py-1.5 shadow-sm border border-gray-100 mb-8">
            <span className="text-sm font-medium text-cta">Psychology-Backed Assessment</span>
          </div>
          
          <h1 className="font-heading text-4xl leading-tight md:text-5xl lg:text-6xl font-bold text-primary mb-6">
            How Future-Ready Is Your <span className="text-cta">3–6 Year Old?</span>
          </h1>
          
          <p className="text-lg md:text-xl text-text-muted mb-10 leading-relaxed max-w-2xl mx-auto">
            A 5-minute parent assessment to uncover hidden developmental growth opportunities and prepare your child for the AI era.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <Link href="/assessment/start" className="w-full sm:w-auto">
              <Button size="lg" className="w-full">
                Start Free Assessment
              </Button>
            </Link>
          </div>
          
          {/* Trust Badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 text-sm font-medium text-text-muted">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span>Expert-designed</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-500" />
              <span>Personalized report</span>
            </div>
            <div className="flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-emerald-500" />
              <span>First consultation free</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
