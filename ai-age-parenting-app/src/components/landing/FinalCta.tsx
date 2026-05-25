import { Button } from "@/components/ui/button"
import Link from "next/link"

export function FinalCtaSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-cta/5 blur-[100px] rounded-full pointer-events-none translate-x-1/3 translate-y-1/3" />
      
      <div className="container relative z-10 mx-auto px-6 text-center max-w-3xl">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
          Your child’s future won’t be shaped by chance.
        </h2>
        <p className="text-lg text-text-muted mb-10 max-w-xl mx-auto">
          Take the first step in understanding their developmental needs today.
        </p>
        <Link href="/assessment/start">
          <Button size="lg" className="px-10">
            Start Free Assessment
          </Button>
        </Link>
      </div>
    </section>
  )
}
