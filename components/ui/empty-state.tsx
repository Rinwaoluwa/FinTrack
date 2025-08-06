import { Inbox, FileText, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface EmptyStateProps {
  type?: "transactions" | "summary" | "general"
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export function EmptyState({ 
  type = "general", 
  title, 
  description, 
  actionLabel, 
  onAction,
  className 
}: EmptyStateProps) {
  const getIcon = () => {
    switch (type) {
      case "transactions":
        return <FileText className="w-12 h-12 text-gray-400" />
      case "summary":
        return <TrendingUp className="w-12 h-12 text-gray-400" />
      default:
        return <Inbox className="w-12 h-12 text-gray-400" />
    }
  }

  const getDefaultContent = () => {
    switch (type) {
      case "transactions":
        return {
          title: "No transactions found",
          description: "There are no transactions to display. Add your first transaction to get started.",
          actionLabel: "Add Transaction"
        }
      case "summary":
        return {
          title: "No summary data",
          description: "Summary data is not available. Please check back later.",
          actionLabel: "Refresh"
        }
      default:
        return {
          title: "No data available",
          description: "There's nothing to display here at the moment.",
          actionLabel: "Refresh"
        }
    }
  }

  const content = {
    title: title || getDefaultContent().title,
    description: description || getDefaultContent().description,
    actionLabel: actionLabel || getDefaultContent().actionLabel
  }

  return (
    <div className={cn("flex flex-col items-center justify-center py-12 px-4 text-center", className)}>
      <div className="mb-4">
        {getIcon()}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{content.title}</h3>
      <p className="text-gray-600 mb-6 max-w-sm">{content.description}</p>
      {onAction && (
        <Button onClick={onAction} variant="outline">
          {content.actionLabel}
        </Button>
      )}
    </div>
  )
} 