"use client";

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import toast from "react-hot-toast"
import { analytics } from "@/lib/analytics"
import { useAssessmentStore } from "@/store/useAssessmentStore"
import { Loader2 } from "lucide-react"

const callbackSchema = z.object({
  parentName: z.string().min(2, "Name must be at least 2 characters"),
  mobileNumber: z.string().min(10, "Valid mobile number required"),
  preferredTime: z.string().min(1, "Please specify a preferred time")
})

type CallbackFormValues = z.infer<typeof callbackSchema>

export function CallbackRequestForm({ onSuccess }: { onSuccess?: () => void }) {
  const { profile } = useAssessmentStore()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CallbackFormValues>({
    resolver: zodResolver(callbackSchema),
    defaultValues: {
      parentName: profile.parentName || "",
      mobileNumber: profile.mobile || "",
      preferredTime: ""
    }
  })

  const onSubmit = async (data: CallbackFormValues) => {
    setIsSubmitting(true)
    
    // Simulate API call for now (store locally as requested)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    analytics.trackCallbackRequested()
    console.log("Callback requested:", data)
    
    toast.success("Callback requested successfully! Our team will reach out to you.", {
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    })
    
    setIsSubmitting(false)
    if (onSuccess) onSuccess()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
      <div className="space-y-2">
        <label className="text-sm font-medium text-text-muted">Parent Name</label>
        <Input 
          {...register("parentName")} 
          placeholder="e.g. John Doe"
          className="border-gray-200"
        />
        {errors.parentName && <p className="text-sm text-red-500">{errors.parentName.message}</p>}
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium text-text-muted">Mobile Number</label>
        <Input 
          {...register("mobileNumber")} 
          placeholder="e.g. 9876543210"
          type="tel"
          className="border-gray-200"
        />
        {errors.mobileNumber && <p className="text-sm text-red-500">{errors.mobileNumber.message}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-text-muted">Preferred Callback Time</label>
        <select 
          {...register("preferredTime")}
          className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="">Select a time</option>
          <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
          <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
          <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
        </select>
        {errors.preferredTime && <p className="text-sm text-red-500">{errors.preferredTime.message}</p>}
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Requesting...
          </>
        ) : (
          "Schedule Callback"
        )}
      </Button>
    </form>
  )
}
