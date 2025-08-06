"use client"

import type React from "react"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import type { Transaction, SortField, SortDirection } from "@/types/dashboard"
import Image from "next/image"

interface TransactionTableProps {
  transactions: Transaction[]
}

export function TransactionTable({ transactions }: TransactionTableProps) {
  const [sortField, setSortField] = useState<SortField>("date")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const sortedTransactions = [...transactions].sort((a, b) => {
    let aValue: any = a[sortField]
    let bValue: any = b[sortField]

    if (sortField === "date") {
      aValue = new Date(aValue)
      bValue = new Date(bValue)
    }

    if (sortField === "amount") {
      aValue = Math.abs(aValue)
      bValue = Math.abs(bValue)
    }

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
    return 0
  })

  const formatAmount = (amount: number) => {
    const absAmount = Math.abs(amount)
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(absAmount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toISOString().split('T')[0] // YYYY-MM-DD format
  }

  const SortButton = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <Button
      variant="ghost"
      className="h-auto p-0 font-medium text-gray-600 hover:text-gray-900 justify-start transition-all-smooth hover-scale button-press group text-xs md:text-sm"
      onClick={() => handleSort(field)}
    >
      {children}
      <Image
        src="/svgs/arrow-bottom-light.svg"
        alt="SearchIcon"
        width={12}
        height={6}
        className={`ml-1 h-2 w-2 md:h-3 md:w-3 transition-all-smooth group-hover:text-teal-600 ${sortField === field ? `${sortDirection === "asc" ? "rotate-180" : ""} text-teal-600` : "group-hover:scale-110"
          }`}
      />
    </Button>
  )

  return (
    <div className="bg-white animate-fade-in-scale w-full">
      <Table className="w-full">
        <TableHeader>
          <TableRow className="border-b border-gray-200">
            <TableHead className="text-left font-medium text-gray-600 py-3 px-4 md:py-6 md:px-8 text-xs md:text-sm">
              <SortButton field="date">Date</SortButton>
            </TableHead>
            <TableHead className="text-left font-medium text-gray-600 py-3 px-4 md:py-6 md:px-8 text-xs md:text-sm">
              <SortButton field="remark">Remark</SortButton>
            </TableHead>
            <TableHead className="text-right font-medium text-gray-600 py-3 px-4 md:py-6 md:px-8 text-xs md:text-sm">
              <SortButton field="amount">Amount</SortButton>
            </TableHead>
            <TableHead className="text-center font-medium text-gray-600 py-3 px-4 md:py-6 md:px-8 text-xs md:text-sm">
              <SortButton field="currency">Currency</SortButton>
            </TableHead>
            <TableHead className="text-center font-medium text-gray-600 py-3 px-4 md:py-6 md:px-8 text-xs md:text-sm">
              <SortButton field="type">Type</SortButton>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedTransactions.map((transaction, index) => (
            <TableRow
              key={transaction.id}
              className="hover:bg-gray-50 border-b border-gray-200 transition-all-smooth group animate-slide-in-right"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <TableCell className="font-medium text-gray-900 py-3 px-4 md:py-6 md:px-8 transition-colors-smooth group-hover:text-gray-800 text-xs md:text-sm">
                {formatDate(transaction.date)}
              </TableCell>
              <TableCell className="text-gray-900 py-3 px-4 md:py-6 md:px-8 transition-colors-smooth group-hover:text-gray-800 text-xs md:text-sm">
                {transaction.remark}
              </TableCell>
              <TableCell className="text-right font-medium text-gray-900 py-3 px-4 md:py-6 md:px-8 transition-colors-smooth group-hover:text-gray-800 text-xs md:text-sm">
                {transaction.amount < 0 ? "-" : ""}
                {formatAmount(transaction.amount)}
              </TableCell>
              <TableCell className="text-center text-gray-900 py-3 px-4 md:py-6 md:px-8 transition-colors-smooth group-hover:text-gray-800 text-xs md:text-sm">
                {transaction.currency}
              </TableCell>
              <TableCell className="text-center py-3 px-4 md:py-6 md:px-8">
                <div className="flex items-center justify-center">
                  <StatusBadge
                    variant={transaction.type === "Credit" ? "credit" : "debit"}
                    size="sm"
                    className="group-hover:scale-105 text-xs md:text-sm"
                  >
                    {transaction.type}
                  </StatusBadge>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
