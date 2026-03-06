import * as React from "react"
import { cn } from "@/lib/utils"

export interface HeroSectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
}

const HeroSection = React.forwardRef<HTMLElement, HeroSectionProps>(
  ({ className, children, ...props }, ref) => (
    <section
      ref={ref}
      className={cn("py-16 max-w-[1200px] mx-auto", className)}
      {...props}
    >
      {children}
    </section>
  )
)
HeroSection.displayName = "HeroSection"

const HeroHeading = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h1
    ref={ref}
    className={cn("zap-text-display-large text-[#2D2E2E] mb-6", className)}
    {...props}
  />
))
HeroHeading.displayName = "HeroHeading"

const HeroDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("zap-text-body-large text-[#6B7280] max-w-2xl", className)}
    {...props}
  />
))
HeroDescription.displayName = "HeroDescription"

const HeroCtaSection = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-wrap gap-4 mt-8", className)}
    {...props}
  />
))
HeroCtaSection.displayName = "HeroCtaSection"

export { HeroSection, HeroHeading, HeroDescription, HeroCtaSection }
