"use client";

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"

interface ExitIntentModalProps {
  onContinue: () => void;
  onLeave: () => void;
}

export function ExitIntentModal({ onContinue, onLeave }: ExitIntentModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [hasTriggered, setHasTriggered] = useState(false)

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // If moving out of the top of the window (towards tabs/address bar)
      if (e.clientY <= 0 && !hasTriggered) {
        setIsOpen(true)
        setHasTriggered(true) // Only trigger once per session
      }
    }

    // Only on desktop
    if (window.matchMedia("(min-width: 768px)").matches) {
      document.addEventListener("mouseleave", handleMouseLeave)
    }

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [hasTriggered])

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 text-center animate-in zoom-in-95 duration-200">
        <div className="mx-auto w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <AlertCircle className="w-6 h-6 text-red-600" />
        </div>
        <h2 className="font-heading font-bold text-lg text-primary mb-2">
          Wait! Don't lose your progress
        </h2>
        <p className="text-text-muted text-sm mb-6">
          Your child's progress insights will be lost if you leave now. Complete the quick assessment to see the results.
        </p>
        <div className="flex flex-col gap-3">
          <Button 
            className="w-full" 
            onClick={() => {
              setIsOpen(false)
              onContinue()
            }}
          >
            Continue Assessment
          </Button>
          <button 
            className="text-sm font-medium text-gray-500 hover:text-gray-700"
            onClick={() => {
              setIsOpen(false)
              onLeave()
            }}
          >
            Leave anyway
          </button>
        </div>
      </div>
    </div>
  )
}
