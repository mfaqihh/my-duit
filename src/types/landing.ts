export type PreviewTabId = 'budget' | 'scan' | 'ai' | 'review'

export interface PreviewTab {
  id: PreviewTabId
  label: string
  shortLabel: string
}

export interface BudgetPocketItem {
  id: string
  name: string
  spent: number
  limit: number
  accentClass: string
  statusLabel: string
}

export interface ReceiptItem {
  name: string
  qty: number
  price: number
}

export interface WorkflowStep {
  number: string
  title: string
  description: string
  highlight: string
}

export interface MonthlyEvaluationData {
  id: string
  monthLabel: string
  healthScore: number
  scoreBadge: string
  totalIncome: number
  totalExpense: number
  savedAmount: number
  savingsRate: number
  topLeakCategory: string
  topLeakAmount: number
  aiTip: string
  breakdown: {
    label: string
    percentage: number
    colorClass: string
  }[]
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}
