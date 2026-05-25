"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface ProcessingLoaderProps {
  childName: string
  onComplete: () => void
}

export function ProcessingLoader({ childName, onComplete }: ProcessingLoaderProps) {
  const [step, setStep] = useState(0)

  const steps = [
    `Analyzing ${childName}'s responses...`,
    "Mapping to the 5 Cs developmental framework...",
    "Evaluating behavioral indicators...",
    "Preparing personalized insights..."
  ]

  useEffect(() => {
    const stepDuration = 1500 // 1.5s per step
    const totalSteps = steps.length
    
    let currentStep = 0
    const interval = setInterval(() => {
      currentStep++
      if (currentStep < totalSteps) {
        setStep(currentStep)
      } else {
        clearInterval(interval)
        setTimeout(onComplete, 500)
      }
    }, stepDuration)

    return () => clearInterval(interval)
  }, [onComplete, steps.length])

  return (
    <div className="flex flex-col items-center justify-center w-full h-[60vh] text-center px-4">
      <div className="relative w-24 h-24 mb-10">
        <motion.div
          className="absolute inset-0 border-4 border-cta/20 rounded-full"
        />
        <motion.div
          className="absolute inset-0 border-4 border-cta rounded-full border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-primary/10 rounded-full animate-pulse" />
        </div>
      </div>

      <div className="h-16 relative w-full max-w-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 w-full font-heading text-lg font-medium text-primary text-center"
          >
            {steps[step]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
