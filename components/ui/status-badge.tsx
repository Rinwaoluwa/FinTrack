"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const statusBadgeVariants = cva(
  "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all-smooth hover-scale",
  {
    variants: {
      variant: {
        active: "bg-[#EAEFF0] text-gray-700 hover:bg-gray-200",
        credit: "bg-[#EAEFF0] text-gray-700 hover:bg-gray-200", 
        debit: "bg-[#EAEFF0] text-gray-700 hover:bg-gray-200",
        success: "bg-green-100 text-green-700 hover:bg-green-200",
        warning: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200",
        error: "bg-red-100 text-red-700 hover:bg-red-200",
      },
      size: {
        sm: "px-2 py-1 text-xs",
        default: "px-3 py-1.5 text-sm",
        lg: "px-4 py-2 text-base",
      },
    },
    defaultVariants: {
      variant: "active",
      size: "default",
    },
  }
)

const statusDotVariants = cva(
  "w-1.5 h-1.5 rounded-full transition-all-smooth animate-pulse-gentle",
  {
    variants: {
      variant: {
        active: "bg-[#087A2E]",
        credit: "bg-[#087A2E]",
        debit: "bg-[#C6381B]",
        success: "bg-[#087A2E]",
        warning: "bg-yellow-500",
        error: "bg-[#C6381B]",
      },
    },
    defaultVariants: {
      variant: "active",
    },
  }
)

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statusBadgeVariants> {
  children: React.ReactNode
}

const StatusBadge = React.forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <div
        className={cn(statusBadgeVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        <div className={cn(statusDotVariants({ variant }))} />
        {children}
      </div>
    )
  }
)
StatusBadge.displayName = "StatusBadge"

export { StatusBadge, statusBadgeVariants, statusDotVariants } 