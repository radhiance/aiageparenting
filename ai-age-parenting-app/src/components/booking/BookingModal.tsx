"use client";

import { useEffect, useState } from "react"
import { useBookingStore } from "@/store/useBookingStore"
import { X } from "lucide-react"
import { WhatsAppCTA } from "./WhatsAppCTA"
import { CallbackRequestForm } from "./CallbackRequestForm"

export function BookingModal() {
  const { isBookingModalOpen, setBookingModalOpen } = useBookingStore()
  const [mounted, setMounted] = useState(false)
  const [mode, setMode] = useState<"options" | "callback">("options")

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !isBookingModalOpen) return null

  const handleClose = () => {
    setBookingModalOpen(false)
    // Reset mode after close animation
    setTimeout(() => setMode("options"), 300)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-100">
          <h2 className="font-heading font-bold text-lg text-primary">
            {mode === "options" ? "Claim Your Free Consultation" : "Schedule Callback"}
          </h2>
          <button 
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {mode === "options" ? (
            <div className="space-y-6">
              <div className="text-center">
                <p className="text-text-muted text-sm">
                  Connect with our child development experts to discuss your child's assessment report and create an actionable growth plan.
                </p>
              </div>

              <div className="space-y-4">
                <WhatsAppCTA />
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-gray-500">Or</span>
                  </div>
                </div>

                <button
                  onClick={() => setMode("callback")}
                  className="w-full py-3 px-4 border border-gray-200 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Schedule a Callback
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <button 
                onClick={() => setMode("options")}
                className="text-sm text-primary hover:underline"
              >
                ← Back to options
              </button>
              <CallbackRequestForm onSuccess={handleClose} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
