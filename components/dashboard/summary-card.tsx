import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MoreHorizontal, TrendingUp, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SummaryCardProps {
  title: string
  value: number
  change: number
  isAmount?: boolean
  delay?: number
}

export function SummaryCard({ title, value, change, isAmount = true, delay = 0 }: SummaryCardProps) {
  const formatValue = (val: number) => {
    if (isAmount) {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(val)
    }
    return val.toString()
  }

  const isPositive = change > 0
  // const TrendIcon = isPositive ? TrendingUp : TrendingDown

  return (
    <Card
      className="bg-gray-100 border-0 hover-lift hover-scale animate-fade-in-up transition-all-smooth group cursor-pointer"
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-sm font-bold text-gray-700 transition-colors-smooth group-hover:text-gray-900">
          {title}
        </CardTitle>
        <Button
          variant="ghost"
          size="icon"
          className="h-4 w-4 p-0 transition-all-smooth hover-scale button-press"
        >
          <MoreHorizontal className="h-4 w-4 text-black hover:text-gray-600 transition-colors-smooth" />
        </Button>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="text-3xl font-bold text-gray-900 mb-1 transition-all-smooth group-hover:text-gray-800">
          {formatValue(value)}
        </div>
        <div
          className={`text-sm font-medium flex items-center transition-all-smooth ${
            isPositive ? "text-green-600 group-hover:text-green-700" : "text-red-600 group-hover:text-red-700"
          }`}
        >
          {/* <TrendIcon className="h-3 w-3 mr-1 transition-transform-smooth group-hover:scale-110" /> */}
          {isPositive ? "+" : ""}
          {change}%
        </div>
      </CardContent>
    </Card>
  )
}
