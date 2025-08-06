"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { BarChart3, CreditCard, FileText, Settings } from "lucide-react"
import { usePathname } from "next/navigation"

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: BarChart3,
  },
  {
    title: "Transactions",
    href: "/transactions",
    icon: CreditCard,
  },
  {
    title: "Reports",
    href: "/reports",
    icon: FileText,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-[320px] h-full bg-white animate-fade-in-scale">
      <nav className="p-4 pt-10 md:pt-0 space-y-1">
        {sidebarItems.map((item, index) => {
          const isActive = pathname === item.href

          return (
            <Button
              key={item.href}
              variant="ghost"
              className={cn(
                "w-full justify-start h-10 px-6 font-medium transition-all-smooth hover-scale button-press group animate-slide-in-right rounded-3xl",
                isActive
                  ? "bg-[#D7DEE1] text-[#3A6C7B] hover:bg-gray-200"
                  : "text-gray-600",
              )}
              style={{ animationDelay: `${index * 100}ms` }}
              asChild
            >
              <a href={item.href}>
                {item.title}
              </a>
            </Button>
          )
        })}
      </nav>
    </div>
  )
}
