<script setup lang="ts">
import {
  ArrowDownLeft,
  ArrowUpRight,
  Camera,
  Plus,
  Search,
  Trash2,
  Upload,
} from 'lucide-vue-next'
import { computed, reactive, ref } from 'vue'
import { formatRupiah } from '@/data/landingData'
import { useFinanceStore } from '@/stores/financeStore'
import type { TransactionSource, TransactionType } from '@/types/finance'

const financeStore = useFinanceStore()

const activeFilter = ref<'all' | TransactionType>('all')
const searchQuery = ref('')
const isFormOpen = ref(false)
const scanNotice = ref('')

const form = reactive({
  title: '',
  category: 'Makan & Ngopi',
  type: 'expense' as TransactionType,
  amount: '',
  date: new Date().toISOString().slice(0, 10),
  source: 'manual' as TransactionSource,
})

const formError = ref('')

const expenseCategories = computed(() =>
  financeStore.budgets.map((b) => b.name),
)

const incomeCategories = ['Pemasukan Utama', 'Freelance', 'Bonus', 'Lainnya']

const availableCategories = computed(() =>
  form.type === 'income' ? incomeCategories : expenseCategories.value,
)

const filteredTransactions = computed(() => {
  return financeStore.transactions.filter((tx) => {
    const matchType =
      activeFilter.value === 'all' || tx.type === activeFilter.value
    const q = searchQuery.value.trim().toLowerCase()
    const matchQuery =
      !q ||
      tx.title.toLowerCase().includes(q) ||
      tx.category.toLowerCase().includes(q)
    return matchType && matchQuery
  })
})

function switchType(nextType: TransactionType) {
  form.type = nextType
  form.category =
    nextType === 'income'
      ? (incomeCategories[0] ?? 'Pemasukan Utama')
      : (expenseCategories.value[0] ?? 'Makan & Ngopi')
}

function handleReceiptUpload(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  // Demo client-side extraction before backend OCR integration
  form.type = 'expense'
  form.title = `Struk ${file.name.replace(/\.[^.]+$/, '')}`
  form.category = expenseCategories.value[0] ?? 'Makan & Ngopi'
  form.amount = '64500'
  form.source = 'scan'
  scanNotice.value = `Foto "${file.name}" terbaca otomatis (simulasi). Silakan cek nominal lalu simpan.`
  isFormOpen.value = true
  input.value = ''
}

function handleAddTransaction() {
  const numericAmount = Number(form.amount)
  if (!form.title.trim() || !numericAmount || numericAmount <= 0) {
    formError.value = 'Judul transaksi dan nominal yang valid wajib diisi.'
    return
  }

  formError.value = ''
  financeStore.addTransaction({
    title: form.title.trim(),
    category: form.category,
    type: form.type,
    amount: numericAmount,
    date: form.date,
    source: form.source,
  })

  form.title = ''
  form.amount = ''
  form.source = 'manual'
  scanNotice.value = ''
  isFormOpen.value = false
}

function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(isoDate))
}
</script>

<template>
  <div class="space-y-6">
    <!-- Top Action Bar -->
    <div
      class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
    >
      <div>
        <h2 class="text-2xl font-extrabold tracking-tight text-ink">
          Catatan Transaksi
        </h2>
        <p class="mt-0.5 text-sm text-ink-muted">
          Pantau seluruh pemasukan dan pengeluaranmu secara real-time.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <label
          class="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-ink/20 bg-surface px-4 py-2.5 text-xs font-bold text-ink transition-colors hover:border-ink hover:bg-surface-muted"
        >
          <Upload class="h-4 w-4 text-forest" aria-hidden="true" />
          <span>Upload Foto Struk</span>
          <input
            type="file"
            accept="image/*"
            class="sr-only"
            @change="handleReceiptUpload"
          />
        </label>

        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-ink bg-forest px-4 py-2.5 text-xs font-bold text-lime-brand shadow-[3px_3px_0px_0px_#111814] transition-colors hover:bg-forest-deep"
          @click="isFormOpen = !isFormOpen"
        >
          <Plus class="h-4 w-4" aria-hidden="true" />
          <span>{{ isFormOpen ? 'Tutup Form' : 'Tambah Manual' }}</span>
        </button>
      </div>
    </div>

    <!-- Collapsible Add Transaction Form -->
    <section
      v-if="isFormOpen"
      class="rounded-2xl border-2 border-ink bg-surface p-5 shadow-[4px_4px_0px_0px_#111814] sm:p-6"
    >
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h3 class="text-base font-bold text-ink">Catat Transaksi Baru</h3>
        <div class="inline-flex rounded-xl border border-ink/15 bg-canvas p-1">
          <button
            type="button"
            :class="[
              'cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors',
              form.type === 'expense'
                ? 'bg-forest text-lime-brand'
                : 'text-ink-muted hover:text-ink',
            ]"
            @click="switchType('expense')"
          >
            Pengeluaran
          </button>
          <button
            type="button"
            :class="[
              'cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors',
              form.type === 'income'
                ? 'bg-forest text-lime-brand'
                : 'text-ink-muted hover:text-ink',
            ]"
            @click="switchType('income')"
          >
            Pemasukan
          </button>
        </div>
      </div>

      <p
        v-if="scanNotice"
        class="mt-3 rounded-xl border border-forest/25 bg-lime-soft px-3.5 py-2 text-xs font-semibold text-forest"
      >
        {{ scanNotice }}
      </p>

      <form
        class="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
        @submit.prevent="handleAddTransaction"
      >
        <div>
          <label for="tx-title" class="block text-xs font-bold text-ink">
            Nama Transaksi
          </label>
          <input
            id="tx-title"
            v-model="form.title"
            type="text"
            placeholder="Contoh: Kopi Susu"
            class="mt-1 w-full rounded-xl border-2 border-ink/15 bg-canvas px-3.5 py-2 text-sm font-medium text-ink focus:border-forest focus:bg-surface focus:outline-none"
          />
        </div>

        <div>
          <label for="tx-category" class="block text-xs font-bold text-ink">
            Kategori
          </label>
          <select
            id="tx-category"
            v-model="form.category"
            class="mt-1 w-full rounded-xl border-2 border-ink/15 bg-canvas px-3.5 py-2 text-sm font-medium text-ink focus:border-forest focus:bg-surface focus:outline-none"
          >
            <option
              v-for="cat in availableCategories"
              :key="cat"
              :value="cat"
            >
              {{ cat }}
            </option>
          </select>
        </div>

        <div>
          <label for="tx-amount" class="block text-xs font-bold text-ink">
            Nominal (Rp)
          </label>
          <input
            id="tx-amount"
            v-model="form.amount"
            type="number"
            min="1"
            placeholder="50000"
            class="mt-1 w-full rounded-xl border-2 border-ink/15 bg-canvas px-3.5 py-2 font-mono text-sm font-medium text-ink focus:border-forest focus:bg-surface focus:outline-none"
          />
        </div>

        <div>
          <label for="tx-date" class="block text-xs font-bold text-ink">
            Tanggal
          </label>
          <input
            id="tx-date"
            v-model="form.date"
            type="date"
            class="mt-1 w-full rounded-xl border-2 border-ink/15 bg-canvas px-3.5 py-2 text-sm font-medium text-ink focus:border-forest focus:bg-surface focus:outline-none"
          />
        </div>

        <div class="flex items-center justify-between gap-3 sm:col-span-2 lg:col-span-4">
          <p v-if="formError" role="alert" class="text-xs font-semibold text-coral">
            {{ formError }}
          </p>
          <span v-else class="text-xs text-ink-muted">
            Saldo dan progres budget akan langsung diperbarui otomatis.
          </span>

          <button
            type="submit"
            class="cursor-pointer rounded-xl border-2 border-ink bg-lime-brand px-5 py-2 text-xs font-bold text-ink shadow-[2px_2px_0px_0px_#111814] transition-colors hover:bg-lime-soft"
          >
            Simpan Transaksi
          </button>
        </div>
      </form>
    </section>

    <!-- Filter & Search Controls -->
    <div
      class="flex flex-col justify-between gap-3 rounded-2xl border-2 border-ink/12 bg-surface p-4 sm:flex-row sm:items-center"
    >
      <div class="inline-flex gap-1.5">
        <button
          v-for="tab in [
            { id: 'all', label: 'Semua' },
            { id: 'income', label: 'Pemasukan' },
            { id: 'expense', label: 'Pengeluaran' },
          ] as const"
          :key="tab.id"
          type="button"
          :class="[
            'cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition-colors',
            activeFilter === tab.id
              ? 'bg-forest text-lime-brand'
              : 'bg-canvas text-ink-muted hover:text-ink',
          ]"
          @click="activeFilter = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="relative w-full sm:max-w-xs">
        <Search
          class="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Cari nama atau kategori..."
          class="w-full rounded-xl border border-ink/15 bg-canvas py-2 pr-3.5 pl-9 text-xs font-medium text-ink placeholder:text-ink-muted focus:border-forest focus:bg-surface focus:outline-none"
        />
      </div>
    </div>

    <!-- Transactions List -->
    <section class="overflow-hidden rounded-2xl border-2 border-ink/12 bg-surface">
      <div
        v-if="filteredTransactions.length === 0"
        class="p-10 text-center text-sm text-ink-muted"
      >
        Belum ada transaksi yang cocok dengan filter saat ini.
      </div>

      <div v-else class="divide-y divide-ink/10">
        <div
          v-for="tx in filteredTransactions"
          :key="tx.id"
          class="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-canvas/70 sm:px-6"
        >
          <div class="flex min-w-0 items-center gap-3.5">
            <span
              :class="[
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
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
              <div class="flex items-center gap-2">
                <p class="truncate text-sm font-bold text-ink">{{ tx.title }}</p>
                <span
                  v-if="tx.source === 'scan'"
                  class="rounded-md bg-lime-soft px-1.5 py-0.5 text-[10px] font-bold text-forest"
                >
                  Scan Foto
                </span>
              </div>
              <p class="text-xs text-ink-muted">
                {{ tx.category }} · {{ formatDate(tx.date) }}
              </p>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <span
              :class="[
                'font-mono text-sm font-bold tabular-nums',
                tx.type === 'income' ? 'text-emerald-700' : 'text-ink',
              ]"
            >
              {{ tx.type === 'income' ? '+' : '-' }}{{ formatRupiah(tx.amount) }}
            </span>

            <button
              type="button"
              class="cursor-pointer rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-orange-50 hover:text-coral"
              :aria-label="`Hapus transaksi ${tx.title}`"
              @click="financeStore.deleteTransaction(tx.id)"
            >
              <Trash2 class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
