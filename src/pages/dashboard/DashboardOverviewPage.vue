<script setup lang="ts">
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Camera,
  TrendingUp,
  Wallet,
} from 'lucide-vue-next'
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { formatRupiah } from '@/data/landingData'
import { useAuthStore } from '@/stores/authStore'
import { useFinanceStore } from '@/stores/financeStore'

const authStore = useAuthStore()
const financeStore = useFinanceStore()

const recentTransactions = computed(() =>
  financeStore.transactions.slice(0, 5),
)

const highestBudgetUsage = computed(() => {
  const sorted = [...financeStore.budgetProgressList].sort(
    (a, b) => b.percentage - a.percentage,
  )
  return sorted[0]
})

function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate)
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
  }).format(date)
}
</script>

<template>
  <div class="space-y-6">
    <!-- Greeting Header -->
    <div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
      <div>
        <h2 class="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Halo, {{ authStore.user?.name ?? 'Teman MyDuit' }}
        </h2>
        <p class="mt-1 text-sm text-ink-muted">
          Berikut kondisi arus kas dan progres budget bulan Desember 2026.
        </p>
      </div>
    </div>

    <!-- KPI Summary Grid -->
    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <!-- Sisa Saldo (Featured Card) -->
      <div
        class="rounded-2xl border-2 border-ink bg-forest p-5 text-white shadow-[4px_4px_0px_0px_#111814]"
      >
        <div class="flex items-center justify-between">
          <p class="text-xs font-semibold text-white/75">Sisa Saldo Bulan Ini</p>
          <Wallet class="h-4 w-4 text-lime-brand" aria-hidden="true" />
        </div>
        <p class="mt-2.5 font-mono text-2xl font-extrabold text-lime-brand tabular-nums">
          {{ formatRupiah(financeStore.balance) }}
        </p>
        <p class="mt-1.5 text-xs text-white/70">
          Rasio tabungan <strong class="font-mono text-white">{{ financeStore.savingsRate }}%</strong>
        </p>
      </div>

      <!-- Total Pemasukan -->
      <div class="rounded-2xl border-2 border-ink/12 bg-surface p-5">
        <div class="flex items-center justify-between">
          <p class="text-xs font-semibold text-ink-muted">Total Pemasukan</p>
          <span
            class="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700"
          >
            <ArrowDownLeft class="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        <p class="mt-2.5 font-mono text-2xl font-extrabold text-ink tabular-nums">
          {{ formatRupiah(financeStore.totalIncome) }}
        </p>
        <p class="mt-1.5 text-xs text-emerald-700">Gaji &amp; sumber lainnya</p>
      </div>

      <!-- Total Pengeluaran -->
      <div class="rounded-2xl border-2 border-ink/12 bg-surface p-5">
        <div class="flex items-center justify-between">
          <p class="text-xs font-semibold text-ink-muted">Total Pengeluaran</p>
          <span
            class="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-100 text-coral"
          >
            <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        <p class="mt-2.5 font-mono text-2xl font-extrabold text-ink tabular-nums">
          {{ formatRupiah(financeStore.totalExpense) }}
        </p>
        <p class="mt-1.5 text-xs text-ink-muted">
          Dari {{ financeStore.transactions.filter((t) => t.type === 'expense').length }} transaksi
        </p>
      </div>

      <!-- Skor Finansial -->
      <div class="rounded-2xl border-2 border-ink/12 bg-surface p-5">
        <div class="flex items-center justify-between">
          <p class="text-xs font-semibold text-ink-muted">Skor Finansial</p>
          <span
            class="flex h-7 w-7 items-center justify-center rounded-lg bg-lime-soft text-forest"
          >
            <TrendingUp class="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        <p class="mt-2.5 font-mono text-2xl font-extrabold text-forest tabular-nums">
          {{ financeStore.healthScore }}<span class="text-sm font-semibold text-ink-muted">/100</span>
        </p>
        <p class="mt-1.5 text-xs font-semibold text-emerald-700">
          {{ financeStore.healthScore >= 80 ? 'Kondisi Sehat' : 'Perlu Pantauan' }}
        </p>
      </div>
    </div>

    <!-- Main 2-Column Content -->
    <div class="grid gap-6 lg:grid-cols-12">
      <!-- Left: Budget Progress + AI Insight -->
      <div class="space-y-6 lg:col-span-7">
        <!-- Budget Progress Card -->
        <section class="rounded-2xl border-2 border-ink/12 bg-surface p-5 sm:p-6">
          <div class="flex items-center justify-between gap-4">
            <div>
              <h3 class="text-lg font-bold text-ink">Progres Budget Bulanan</h3>
              <p class="text-xs text-ink-muted">
                Terpakai {{ formatRupiah(financeStore.totalBudgetSpent) }} dari
                {{ formatRupiah(financeStore.totalBudgetLimit) }}
              </p>
            </div>
            <RouterLink
              to="/dashboard/budgets"
              class="inline-flex items-center gap-1 text-xs font-bold text-forest hover:underline"
            >
              Kelola Budget
              <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
            </RouterLink>
          </div>

          <div class="mt-5 space-y-4">
            <div
              v-for="item in financeStore.budgetProgressList"
              :key="item.id"
              class="rounded-xl border border-ink/10 bg-canvas p-3.5"
            >
              <div class="flex items-center justify-between gap-2 text-xs">
                <span class="font-bold text-ink">{{ item.name }}</span>
                <span class="font-mono font-semibold text-ink-muted tabular-nums">
                  {{ formatRupiah(item.spent) }} / {{ formatRupiah(item.limit) }}
                </span>
              </div>
              <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink/10">
                <div
                  :class="[
                    'h-full rounded-full transition-all duration-300',
                    item.status === 'over' ? 'bg-coral' : item.colorClass,
                  ]"
                  :style="{ width: `${Math.min(100, item.percentage)}%` }"
                />
              </div>
              <div class="mt-1.5 flex items-center justify-between text-[11px]">
                <span
                  :class="
                    item.status === 'over'
                      ? 'font-bold text-coral'
                      : item.status === 'waspada'
                        ? 'font-semibold text-amber-700'
                        : 'text-ink-muted'
                  "
                >
                  {{
                    item.status === 'over'
                      ? 'Melebihi batas budget'
                      : item.status === 'waspada'
                        ? 'Mendekati batas'
                        : 'Masih aman'
                  }}
                </span>
                <span class="font-mono font-bold text-ink">
                  {{ item.percentage }}%
                </span>
              </div>
            </div>
          </div>
        </section>

        <!-- AI Insight Box -->
        <section
          class="flex items-start gap-3.5 rounded-2xl border-2 border-ink bg-lime-soft p-5"
        >
          <span
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink bg-lime-brand text-ink"
          >
            <Bot class="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 class="text-sm font-bold text-ink">Ringkasan AI Planner</h3>
            <p class="mt-1 text-xs leading-relaxed text-ink/85 sm:text-sm">
              Rasio tabunganmu bulan ini berada di
              <strong class="font-mono text-forest">{{ financeStore.savingsRate }}%</strong>.
              <template v-if="highestBudgetUsage">
                Pos dengan pemakaian tertinggi saat ini adalah
                <strong>{{ highestBudgetUsage.name }}</strong>
                (<span class="font-mono">{{ highestBudgetUsage.percentage }}%</span>).
                Pertahankan ritme pengeluaran agar target akhir bulan tercapai.
              </template>
            </p>
          </div>
        </section>
      </div>

      <!-- Right: Recent Transactions -->
      <section
        class="flex flex-col justify-between rounded-2xl border-2 border-ink/12 bg-surface p-5 sm:p-6 lg:col-span-5"
      >
        <div>
          <div class="flex items-center justify-between gap-4">
            <div>
              <h3 class="text-lg font-bold text-ink">Transaksi Terbaru</h3>
              <p class="text-xs text-ink-muted">Aktivitas arus kas terakhir</p>
            </div>
            <RouterLink
              to="/dashboard/transactions"
              class="inline-flex items-center gap-1 text-xs font-bold text-forest hover:underline"
            >
              Lihat Semua
              <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
            </RouterLink>
          </div>

          <div class="mt-5 divide-y divide-ink/10">
            <div
              v-for="tx in recentTransactions"
              :key="tx.id"
              class="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div class="flex min-w-0 items-center gap-3">
                <span
                  :class="[
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
                    tx.type === 'income'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-surface-muted text-ink',
                  ]"
                >
                  <ArrowDownLeft
                    v-if="tx.type === 'income'"
                    class="h-4 w-4"
                    aria-hidden="true"
                  />
                  <Camera
                    v-else-if="tx.source === 'scan'"
                    class="h-4 w-4 text-forest"
                    aria-hidden="true"
                  />
                  <ArrowUpRight v-else class="h-4 w-4" aria-hidden="true" />
                </span>
                <div class="min-w-0">
                  <p class="truncate text-sm font-bold text-ink">
                    {{ tx.title }}
                  </p>
                  <p class="truncate text-xs text-ink-muted">
                    {{ tx.category }} · {{ formatShortDate(tx.date) }}
                  </p>
                </div>
              </div>

              <span
                :class="[
                  'shrink-0 font-mono text-xs font-bold tabular-nums sm:text-sm',
                  tx.type === 'income' ? 'text-emerald-700' : 'text-ink',
                ]"
              >
                {{ tx.type === 'income' ? '+' : '-' }}{{ formatRupiah(tx.amount) }}
              </span>
            </div>
          </div>
        </div>

        <RouterLink
          to="/dashboard/transactions"
          class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-ink bg-canvas px-4 py-2.5 text-xs font-bold text-ink transition-colors hover:bg-surface-muted"
        >
          Tambah Transaksi atau Scan Struk
        </RouterLink>
      </section>
    </div>
  </div>
</template>
