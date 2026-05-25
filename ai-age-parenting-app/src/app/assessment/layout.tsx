import { ReactNode } from "react"
import Link from "next/link"

export default function AssessmentLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="w-full bg-white border-b border-gray-100 py-4 px-6 flex justify-between items-center sticky top-0 z-50">
        <Link href="/" className="font-heading font-bold text-lg text-primary tracking-tight outline-none">
          AI Age<span className="text-cta">Parenting</span>
        </Link>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center relative w-full h-full p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  )
}
