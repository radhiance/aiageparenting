import { Button } from "@/components/ui/button"
import { PhoneCall } from "lucide-react"
import { useBookingStore } from "@/store/useBookingStore"
import { analytics } from "@/lib/analytics"

export function InlineCTA() {
  const { setBookingModalOpen } = useBookingStore()

  const handleOpen = () => {
    analytics.trackBookingOpened()
    setBookingModalOpen(true)
  }

  return (
    <div className="my-10 bg-muted/50 rounded-2xl p-6 text-center border border-gray-100">
      <h4 className="font-heading text-xl font-bold text-primary mb-2">
        Want a child expert to decode this report for you?
      </h4>
      <p className="text-text-muted text-sm mb-6">
        Get actionable routines tailored specifically to your child's profile.
      </p>
      <Button size="lg" className="w-full sm:w-auto" onClick={handleOpen}>
        <PhoneCall className="w-4 h-4 mr-2" />
        Talk To A Child Development Expert
      </Button>
    </div>
  )
}

export function StickyReportCTA() {
  const { setBookingModalOpen } = useBookingStore()

  const handleOpen = () => {
    analytics.trackBookingOpened()
    setBookingModalOpen(true)
  }

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.08)] z-50 animate-in slide-in-from-bottom-full duration-500 pb-8 sm:pb-4">
      <div className="container max-w-lg mx-auto flex flex-col sm:flex-row items-center gap-3">
        <div className="flex-1 w-full text-center sm:text-left hidden sm:block">
          <p className="font-bold text-primary text-sm">Free first consultation</p>
          <p className="text-xs text-text-muted">Discuss this report with an expert</p>
        </div>
        <Button size="lg" className="w-full sm:w-auto flex-shrink-0" onClick={handleOpen}>
          Get My Child's Action Plan
        </Button>
      </div>
    </div>
  )
}
