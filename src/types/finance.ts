export type TransactionType = 'income' | 'expense'
export type TransactionSource = 'manual' | 'scan'

export interface TransactionItem {
  id: string
  title: string
  category: string
  type: TransactionType
  amount: number
  date: string
  source: TransactionSource
  note?: string
}

export interface BudgetCategory {
  id: string
  name: string
  limit: number
  colorClass: string
}

export interface AuthUser {
  name: string
  email: string
}
