import * as React from "react"
import { cn } from "@/lib/utils"

export interface TwoColumnLayoutProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  ratio?: "50-50" | "60-40"
}

const TwoColumnLayout = React.forwardRef<HTMLDivElement, TwoColumnLayoutProps>(
  ({ className, children, ratio = "50-50", ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center",
        ratio === "60-40" && "lg:grid-cols-[6fr_4fr]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
)
TwoColumnLayout.displayName = "TwoColumnLayout"

const TwoColumnLeft = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("order-2 lg:order-1", className)} {...props} />
))
TwoColumnLeft.displayName = "TwoColumnLeft"

const TwoColumnRight = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("order-1 lg:order-2", className)} {...props} />
))
TwoColumnRight.displayName = "TwoColumnRight"

export { TwoColumnLayout, TwoColumnLeft, TwoColumnRight }
