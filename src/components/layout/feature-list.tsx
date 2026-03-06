import * as React from "react"
import { cn } from "@/lib/utils"

export interface FeatureListItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  icon: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
}

const FeatureList = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col gap-4", className)} {...props}>
    {children}
  </div>
))
FeatureList.displayName = "FeatureList"

const FeatureListItem = React.forwardRef<HTMLDivElement, FeatureListItemProps>(
  ({ className, icon, title, description, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex gap-4 items-start", className)}
      {...props}
    >
      <div className="w-6 h-6 shrink-0 flex items-center justify-center text-[#6366F1]">
        {icon}
      </div>
      <div>
        <div className="zap-text-heading-small text-[#2D2E2E] mb-1">
          {title}
        </div>
        {description && (
          <p className="zap-text-body-small text-[#6B7280]">{description}</p>
        )}
      </div>
    </div>
  )
)
FeatureListItem.displayName = "FeatureListItem"

export { FeatureList, FeatureListItem }
