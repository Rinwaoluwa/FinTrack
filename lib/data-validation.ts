import type { Transaction, DashboardSummary, User } from "@/types/dashboard"

export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

export function validateTransaction(transaction: any): ValidationResult {
  const errors: string[] = []

  // Check required fields
  if (!transaction.id || typeof transaction.id !== 'string') {
    errors.push('Transaction ID is required and must be a string')
  }

  if (!transaction.date || typeof transaction.date !== 'string') {
    errors.push('Transaction date is required and must be a string')
  } else {
    // Validate date format (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/
    if (!dateRegex.test(transaction.date)) {
      errors.push('Transaction date must be in YYYY-MM-DD format')
    } else {
      const date = new Date(transaction.date)
      if (isNaN(date.getTime())) {
        errors.push('Transaction date is invalid')
      }
    }
  }

  if (!transaction.remark || typeof transaction.remark !== 'string') {
    errors.push('Transaction remark is required and must be a string')
  }

  if (typeof transaction.amount !== 'number' || isNaN(transaction.amount)) {
    errors.push('Transaction amount is required and must be a valid number')
  }

  if (!transaction.currency || typeof transaction.currency !== 'string') {
    errors.push('Transaction currency is required and must be a string')
  }

  if (!transaction.type || !['Credit', 'Debit'].includes(transaction.type)) {
    errors.push('Transaction type must be either "Credit" or "Debit"')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export function validateDashboardSummary(summary: any): ValidationResult {
  const errors: string[] = []

  const requiredFields = [
    'totalBalance', 'totalCredits', 'totalDebits', 'transactionCount',
    'balanceChange', 'creditsChange', 'debitsChange', 'transactionChange'
  ]

  for (const field of requiredFields) {
    if (typeof summary[field] !== 'number' || isNaN(summary[field])) {
      errors.push(`${field} is required and must be a valid number`)
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export function validateUser(user: any): ValidationResult {
  const errors: string[] = []

  if (!user.id || typeof user.id !== 'string') {
    errors.push('User ID is required and must be a string')
  }

  if (!user.name || typeof user.name !== 'string') {
    errors.push('User name is required and must be a string')
  }

  if (!user.avatar || typeof user.avatar !== 'string') {
    errors.push('User avatar is required and must be a string')
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

export function sanitizeTransaction(transaction: any): Transaction | null {
  const validation = validateTransaction(transaction)
  
  if (!validation.isValid) {
    console.error('Invalid transaction data:', validation.errors)
    return null
  }

  return {
    id: transaction.id,
    date: transaction.date,
    remark: transaction.remark,
    amount: Number(transaction.amount),
    currency: transaction.currency,
    type: transaction.type as 'Credit' | 'Debit'
  }
}

export function sanitizeDashboardSummary(summary: any): DashboardSummary | null {
  const validation = validateDashboardSummary(summary)
  
  if (!validation.isValid) {
    console.error('Invalid summary data:', validation.errors)
    return null
  }

  return {
    totalBalance: Number(summary.totalBalance),
    totalCredits: Number(summary.totalCredits),
    totalDebits: Number(summary.totalDebits),
    transactionCount: Number(summary.transactionCount),
    balanceChange: Number(summary.balanceChange),
    creditsChange: Number(summary.creditsChange),
    debitsChange: Number(summary.debitsChange),
    transactionChange: Number(summary.transactionChange)
  }
}

export function sanitizeUser(user: any): User | null {
  const validation = validateUser(user)
  
  if (!validation.isValid) {
    console.error('Invalid user data:', validation.errors)
    return null
  }

  return {
    id: user.id,
    name: user.name,
    avatar: user.avatar
  }
} 