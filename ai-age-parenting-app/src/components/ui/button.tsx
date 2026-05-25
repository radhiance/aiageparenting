import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "ghost" | "outline"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
          {
            "bg-cta text-cta-foreground hover:bg-cta-hover shadow-[0_8px_24px_rgba(13,148,136,0.25)] hover:-translate-y-0.5": variant === "default",
            "bg-muted text-primary hover:bg-gray-200": variant === "secondary",
            "border border-gray-200 text-primary hover:bg-gray-50": variant === "outline",
            "hover:bg-gray-100 text-primary": variant === "ghost",
            "h-14 px-8 text-base": size === "default",
            "h-10 px-6 text-sm": size === "sm",
            "h-16 px-12 text-lg": size === "lg",
            "h-12 w-12": size === "icon",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
