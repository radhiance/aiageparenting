"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAssessmentStore, ChildGender, ChildAge } from "@/store/useAssessmentStore"
import { ShieldCheck } from "lucide-react"
import { analytics } from "@/lib/analytics"
import toast from "react-hot-toast"

export function ProfileForm() {
  const router = useRouter()
  const { profile, setProfile } = useAssessmentStore()
  
  const [formData, setFormData] = useState(profile)
  const [isValid, setIsValid] = useState(false)

  // Track profile started once on mount
  useEffect(() => {
    analytics.trackProfileStarted()
  }, [])

  useEffect(() => {
    const parentNameValid = formData.parentName.trim().length >= 2
    const mobileValid = /^\+?[0-9]{10,14}$/.test(formData.mobile.replace(/\s+/g, ''))
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    const childNameValid = formData.childName.trim().length >= 1
    const genderValid = formData.childGender !== ""
    const ageValid = formData.childAge !== null && [3, 4, 5, 6].includes(formData.childAge)

    setIsValid(parentNameValid && mobileValid && emailValid && childNameValid && genderValid && ageValid)
  }, [formData])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isValid) {
      setProfile(formData)
      analytics.trackProfileCompleted()
      router.push("/assessment/quiz")
    } else {
      toast.error("Please fill in all fields correctly to begin.")
    }
  }

  const handleGenderSelect = (gender: ChildGender) => {
    setFormData(prev => ({ ...prev, childGender: gender }))
  }

  const handleAgeSelect = (age: ChildAge) => {
    setFormData(prev => ({ ...prev, childAge: age }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-lg mx-auto bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100"
    >
      <div className="mb-8 text-center">
        <h1 className="font-heading text-2xl font-bold text-primary mb-2">Let's personalize your assessment</h1>
        <p className="text-text-muted text-sm">We need a few details to tailor the 5 Cs report for your child.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-muted">Parent Details</h2>
          <div className="space-y-3">
            <Input 
              type="text" 
              placeholder="Your Full Name" 
              value={formData.parentName}
              onChange={(e) => setFormData(prev => ({ ...prev, parentName: e.target.value }))}
            />
            <Input 
              type="tel" 
              placeholder="Mobile Number (e.g. +91 9876543210)" 
              value={formData.mobile}
              onChange={(e) => setFormData(prev => ({ ...prev, mobile: e.target.value }))}
            />
            <Input 
              type="email" 
              placeholder="Email Address" 
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>
        </div>

        <div className="space-y-4 pt-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-text-muted">Child Details</h2>
          <div className="space-y-4">
            <Input 
              type="text" 
              placeholder="Child's First Name" 
              value={formData.childName}
              onChange={(e) => setFormData(prev => ({ ...prev, childName: e.target.value }))}
            />
            
            <div>
              <label className="block text-sm text-text-muted mb-2 font-medium">Child's Gender</label>
              <div className="flex flex-wrap gap-2">
                {(["Boy", "Girl", "Prefer not to say"] as ChildGender[]).map(gender => (
                  <button
                    key={gender}
                    type="button"
                    onClick={() => handleGenderSelect(gender)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                      formData.childGender === gender 
                      ? "bg-primary text-white border-primary" 
                      : "bg-white text-text-muted border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {gender}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-text-muted mb-2 font-medium">Child's Age (3-6 years only)</label>
              <div className="flex gap-3">
                {([3, 4, 5, 6] as ChildAge[]).map(age => (
                  <button
                    key={age}
                    type="button"
                    onClick={() => handleAgeSelect(age)}
                    className={`w-12 h-12 rounded-xl text-lg font-bold transition-colors border ${
                      formData.childAge === age 
                      ? "bg-cta text-white border-cta shadow-md" 
                      : "bg-white text-primary border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {age}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6">
          <Button 
            type="submit" 
            size="lg" 
            className="w-full"
          >
            Begin Assessment
          </Button>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-text-muted">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Your information is only used to personalize your child's report.</span>
          </div>
        </div>
      </form>
    </motion.div>
  )
}
