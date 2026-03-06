import * as React from "react"
import { cn } from "@/lib/utils"

export type CardGridProps = React.HTMLAttributes<HTMLDivElement>

const CardGrid = React.forwardRef<HTMLDivElement, CardGridProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
        className
      )}
      {...props}
    />
  )
)
CardGrid.displayName = "CardGrid"

export { CardGrid }
