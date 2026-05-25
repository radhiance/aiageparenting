"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useAssessmentStore } from "@/store/useAssessmentStore"
import { questions, Option } from "@/lib/questions"
import { ProgressBar } from "@/components/assessment/ProgressBar"
import { ArrowLeft } from "lucide-react"
import { ExitIntentModal } from "@/components/assessment/ExitIntentModal"
import { analytics } from "@/lib/analytics"

export default function QuizPage() {
  const router = useRouter()
  const { profile, currentQuestionIndex, setAnswer, quizAnswers, nextQuestion, previousQuestion } = useAssessmentStore()
  
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  
  // Guard route
  useEffect(() => {
    if (!profile.childName || !profile.childAge) {
      router.replace("/assessment/start")
    } else if (currentQuestionIndex === 0 && Object.keys(quizAnswers).length === 0) {
      analytics.trackQuizStarted()
    }
  }, [profile, router, currentQuestionIndex, quizAnswers])

  const question = questions[currentQuestionIndex]
  const isFirstQuestion = currentQuestionIndex === 0
  
  // Sync selected state if moving back
  useEffect(() => {
    if (question && quizAnswers[question.id]) {
      setSelectedOptionId(quizAnswers[question.id])
    } else {
      setSelectedOptionId(null)
    }
  }, [currentQuestionIndex, question, quizAnswers])

  if (!question) {
    return null
  }

  const handleSelectOption = (option: Option) => {
    if (selectedOptionId) return // Prevent multi-clicks during transition
    
    setSelectedOptionId(option.id)
    setAnswer(question.id, option.id)
    analytics.trackQuestionAnswered(question.id)
    
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        nextQuestion()
      } else {
        analytics.trackQuizCompleted()
        router.push("/assessment/calculating")
      }
    }, 450)
  }

  const handleBack = () => {
    if (!isFirstQuestion) {
      previousQuestion()
    } else {
      router.push("/assessment/start")
    }
  }

  const handleExitLeave = () => {
    analytics.trackQuizAbandoned(currentQuestionIndex)
    // Could route somewhere else, or just let them close
  }

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col h-full min-h-[70vh]">
      <ExitIntentModal 
        onContinue={() => {}} 
        onLeave={handleExitLeave} 
      />

      <div className="mb-4">
        <button 
          onClick={handleBack}
          className="flex items-center text-sm font-medium text-text-muted hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </button>
      </div>

      <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex-1 flex flex-col"
        >
          <h2 className="text-2xl md:text-3xl font-heading font-semibold text-primary mb-8 leading-snug">
            {question.text}
          </h2>

          <div className="flex flex-col gap-3 mt-auto mb-4">
            {question.options.map((option) => {
              const isSelected = selectedOptionId === option.id
              return (
                <button
                  key={option.id}
                  onClick={() => handleSelectOption(option)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 focus:outline-none flex items-center ${
                    isSelected
                      ? "bg-primary border-primary text-white shadow-lg scale-[0.98]"
                      : "bg-white border-gray-200 text-primary hover:border-cta hover:bg-gray-50 active:scale-[0.98]"
                  }`}
                >
                  <span className="text-base font-medium leading-relaxed">{option.text}</span>
                </button>
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
