"use client"

import * as React from "react"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export interface BreadcrumbItem {
  label: string
  href?: string
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[]
  separator?: React.ReactNode
}

const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, items, separator, ...props }, ref) => {
    const Separator = separator ?? (
      <ChevronRight className="w-4 h-4 text-[#6B7280] shrink-0" aria-hidden />
    )

    return (
      <nav
        ref={ref}
        aria-label="Breadcrumb"
        className={cn(
          "flex items-center gap-2 py-4 text-sm text-[#6B7280]",
          className
        )}
        {...props}
      >
        {items.map((item, index) => {
          const is_last = index === items.length - 1
          return (
            <React.Fragment key={index}>
              {index > 0 && Separator}
              {item.href && !is_last ? (
                <a
                  href={item.href}
                  className="hover:text-[#2D2E2E] transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <span
                  className={is_last ? "text-[#2D2E2E] font-medium" : undefined}
                >
                  {item.label}
                </span>
              )}
            </React.Fragment>
          )
        })}
      </nav>
    )
  }
)
Breadcrumb.displayName = "Breadcrumb"

export { Breadcrumb }
