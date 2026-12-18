import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { BudgetCategory, TransactionItem } from '@/types/finance'

const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'tx-1',
    title: 'Gaji Bulanan',
    category: 'Pemasukan Utama',
    type: 'income',
    amount: 6_500_000,
    date: '2026-12-01',
    source: 'manual',
    note: 'Transfer payroll Desember',
  },
  {
    id: 'tx-2',
    title: 'Bayar Kos & Listrik',
    category: 'Kos & Tagihan',
    type: 'expense',
    amount: 1_650_000,
    date: '2026-12-02',
    source: 'manual',
    note: 'Tagihan rutin bulanan',
  },
  {
    id: 'tx-3',
    title: 'Proyek Freelance Landing Page',
    category: 'Freelance',
    type: 'income',
    amount: 1_800_000,
    date: '2026-12-06',
    source: 'manual',
    note: 'Pelunasan klien',
  },
  {
    id: 'tx-4',
    title: 'Belanja Bulanan Minimarket',
    category: 'Makan & Ngopi',
    type: 'expense',
    amount: 425_000,
    date: '2026-12-08',
    source: 'scan',
    note: 'Otomatis dari foto struk',
  },
  {
    id: 'tx-5',
    title: 'Kopi Senja & Croissant',
    category: 'Makan & Ngopi',
    type: 'expense',
    amount: 57_200,
    date: '2026-12-11',
    source: 'scan',
    note: 'Otomatis dari foto struk',
  },
  {
    id: 'tx-6',
    title: 'Top Up E-Money & Ojol',
    category: 'Transportasi',
    type: 'expense',
    amount: 260_000,
    date: '2026-12-12',
    source: 'manual',
  },
  {
    id: 'tx-7',
    title: 'Nonton Bioskop & Dinner',
    category: 'Self-Reward',
    type: 'expense',
    amount: 340_000,
    date: '2026-12-14',
    source: 'scan',
  },
  {
    id: 'tx-8',
    title: 'Makan Siang & Jajan Harian',
    category: 'Makan & Ngopi',
    type: 'expense',
    amount: 380_000,
    date: '2026-12-16',
    source: 'manual',
  },
  {
    id: 'tx-9',
    title: 'Langganan Musik & Cloud',
    category: 'Self-Reward',
    type: 'expense',
    amount: 89_000,
    date: '2026-12-17',
    source: 'manual',
  },
]

const INITIAL_BUDGETS: BudgetCategory[] = [
  { id: 'b-1', name: 'Makan & Ngopi', limit: 1_400_000, colorClass: 'bg-forest' },
  { id: 'b-2', name: 'Kos & Tagihan', limit: 1_750_000, colorClass: 'bg-sky-accent' },
  { id: 'b-3', name: 'Transportasi', limit: 500_000, colorClass: 'bg-emerald-500' },
  { id: 'b-4', name: 'Self-Reward', limit: 600_000, colorClass: 'bg-coral' },
]

export const useFinanceStore = defineStore('finance', () => {
  const transactions = ref<TransactionItem[]>(INITIAL_TRANSACTIONS)
  const budgets = ref<BudgetCategory[]>(INITIAL_BUDGETS)

  const totalIncome = computed(() =>
    transactions.value
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),
  )

  const totalExpense = computed(() =>
    transactions.value
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0),
  )

  const balance = computed(() => totalIncome.value - totalExpense.value)

  const savingsRate = computed(() => {
    if (totalIncome.value <= 0) return 0
    return Math.max(
      0,
      Math.round(((totalIncome.value - totalExpense.value) / totalIncome.value) * 100),
    )
  })

  const healthScore = computed(() => {
    const base = 55 + Math.min(40, Math.round(savingsRate.value * 0.85))
    return Math.min(98, Math.max(40, base))
  })

  const budgetProgressList = computed(() =>
    budgets.value.map((budget) => {
      const spent = transactions.value
        .filter((t) => t.type === 'expense' && t.category === budget.name)
        .reduce((sum, t) => sum + t.amount, 0)
      const percentage =
        budget.limit > 0 ? Math.round((spent / budget.limit) * 100) : 0
      const remaining = budget.limit - spent

      let status: 'aman' | 'waspada' | 'over' = 'aman'
      if (percentage >= 100) status = 'over'
      else if (percentage >= 80) status = 'waspada'

      return {
        ...budget,
        spent,
        remaining,
        percentage,
        status,
      }
    }),
  )

  const totalBudgetLimit = computed(() =>
    budgets.value.reduce((sum, item) => sum + item.limit, 0),
  )

  const totalBudgetSpent = computed(() =>
    budgetProgressList.value.reduce((sum, item) => sum + item.spent, 0),
  )

  function addTransaction(payload: Omit<TransactionItem, 'id'>) {
    transactions.value.unshift({
      ...payload,
      id: `tx-${Date.now()}`,
    })
  }

  function deleteTransaction(id: string) {
    transactions.value = transactions.value.filter((t) => t.id !== id)
  }

  function updateBudgetLimit(id: string, newLimit: number) {
    const target = budgets.value.find((b) => b.id === id)
    if (target && newLimit > 0) {
      target.limit = newLimit
    }
  }

  function addBudgetCategory(name: string, limit: number) {
    const palette = ['bg-forest', 'bg-sky-accent', 'bg-coral', 'bg-emerald-500']
    const colorClass = palette[budgets.value.length % palette.length] ?? 'bg-forest'
    budgets.value.push({
      id: `b-${Date.now()}`,
      name: name.trim(),
      limit,
      colorClass,
    })
  }

  return {
    transactions,
    budgets,
    totalIncome,
    totalExpense,
    balance,
    savingsRate,
    healthScore,
    budgetProgressList,
    totalBudgetLimit,
    totalBudgetSpent,
    addTransaction,
    deleteTransaction,
    updateBudgetLimit,
    addBudgetCategory,
  }
})
