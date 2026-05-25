import Link from "next/link"

export function Footer() {
  return (
    <footer className="w-full py-8 mt-auto border-t border-gray-100 bg-white">
      <div className="container max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <h3 className="font-heading font-bold text-primary mb-1">AI Age Parenting</h3>
            <p className="text-xs text-text-muted max-w-sm">
              This assessment is informational and not a clinical diagnosis. It is designed to help parents discover developmental growth opportunities.
            </p>
          </div>
          <div className="flex gap-4 text-sm text-text-muted">
            <Link href="/legal/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/legal/terms" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} AI Age Parenting. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
