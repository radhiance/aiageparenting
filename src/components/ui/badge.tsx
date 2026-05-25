import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "success" | "warning" | "destructive"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors focus:outline-none",
        {
          "border-transparent bg-primary text-primary-foreground": variant === "default",
          "border-transparent bg-muted text-primary": variant === "secondary",
          "text-text-muted border border-gray-200": variant === "outline",
          "border-transparent bg-emerald-100 text-emerald-800": variant === "success",
          "border-transparent bg-amber-100 text-amber-800": variant === "warning",
          "border-transparent bg-rose-100 text-rose-800": variant === "destructive",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
