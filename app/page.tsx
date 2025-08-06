"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MoreHorizontal } from "lucide-react"
import { SummaryCard } from "@/components/dashboard/summary-card"
import { TransactionTable } from "@/components/dashboard/transaction-table"
import { AvatarGroup } from "@/components/ui/avatar-group"
import { StatusBadge } from "@/components/ui/status-badge"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import { mockTransactions, mockSummary, mockUsers } from "@/data/mockData"
import Image from "next/image"
import { useIsMobile } from "@/hooks/use-mobile"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <ErrorBoundary>
      <div className="px-6 pt-4 pb-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 animate-fade-in-up">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1B2528] transition-colors-smooth hover:text-gray-800">
            Wallet Ledger
          </h1>
          <Button
            variant="ghost"
            size="icon"
            className="h-4 w-4 sm:h-5 sm:w-5 p-0 hover-scale button-press transition-all-smooth group"
          >
            <Image
              src="/svgs/arrow-bottom.svg"
              alt="SearchIcon"
              width={12}
              height={6}
              className="h-3 w-3 sm:h-4 sm:w-4 transition-all-smooth group-hover:scale-110"
            />
          </Button>
          <StatusBadge variant="active" size="sm" className="animate-bounce-gentle text-xs sm:text-sm">
            Active
          </StatusBadge>
        </div>
        <div className="flex items-center space-x-2">
          <Button size="sm" className="bg-[#4B8B9F] hover:bg-[#3D7789] text-black px-4 sm:px-5 py-1 rounded-2xl transition-all-smooth hover-scale button-press hover-glow font-medium text-xs sm:text-sm">
            Share
          </Button>
          <Button variant="outline" size="icon" className="h-7 w-7 sm:h-8 sm:w-8 rounded-xl border-[#BBC7C9] border=[1.5px] bg-white hover:bg-gray-50 hover-scale button-press transition-all-smooth group">
            <MoreHorizontal className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600 transition-all-smooth group-hover:scale-110 group-hover:text-gray-800" />
          </Button>
        </div>
      </div>

      {/* User Avatars */}
      <div className="flex items-center space-x-3 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
        <div className="hover-scale transition-all-smooth">
          <AvatarGroup users={mockUsers} maxVisible={4} />
        </div>
        <span className="text-sm text-gray-500 font-medium transition-colors-smooth hover:text-gray-700">
          Ava, Liam, Noah +12 others
        </span>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
          <div className="border-b border-gray-200 border-b-[1.5px] w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2 bg-transparent p-0 h-auto">
              <TabsTrigger
                value="overview"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-teal-600 data-[state=active]:text-teal-600 rounded-none pb-3 font-medium transition-all-smooth hover-scale button-press text-gray-600 data-[state=inactive]:text-gray-500"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="transactions"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-teal-600 data-[state=active]:text-teal-600 rounded-none pb-3 font-medium transition-all-smooth hover-scale button-press text-gray-600 data-[state=inactive]:text-gray-500"
              >
                Transactions
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* Summary Section */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-6 transition-colors-smooth hover:text-gray-800">
              Summary
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <SummaryCard
                title="Total Balance"
                value={mockSummary.totalBalance}
                change={mockSummary.balanceChange}
                delay={0}
              />
              <SummaryCard
                title="Total Credits"
                value={mockSummary.totalCredits}
                change={mockSummary.creditsChange}
                delay={100}
              />
              <SummaryCard
                title="Total Debits"
                value={mockSummary.totalDebits}
                change={mockSummary.debitsChange}
                delay={200}
              />
              <SummaryCard
                title="Transactions"
                value={mockSummary.transactionCount}
                change={mockSummary.transactionChange}
                isAmount={false}
                delay={300}
              />
            </div>
          </div>

          {/* Transactions Table */}
          <div className="mt-8">
            <TransactionTable transactions={mockTransactions} />
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6 mt-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-6 transition-colors-smooth hover:text-gray-800">
              All Transactions
            </h2>
            <TransactionTable transactions={mockTransactions} />
          </div>
        </TabsContent>
      </Tabs>
      </div>
    </ErrorBoundary>
  )
}
