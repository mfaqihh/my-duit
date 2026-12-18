<script setup lang="ts">
import { Check, Pencil, Plus, WalletCards } from 'lucide-vue-next'
import { computed, reactive, ref } from 'vue'
import { formatRupiah } from '@/data/landingData'
import { useFinanceStore } from '@/stores/financeStore'

const financeStore = useFinanceStore()

const isAddOpen = ref(false)
const editingBudgetId = ref<string | null>(null)
const editLimitValue = ref('')

const newBudget = reactive({
  name: '',
  limit: '',
})
const newBudgetError = ref('')

const totalRemaining = computed(
  () => financeStore.totalBudgetLimit - financeStore.totalBudgetSpent,
)

const overallPercentage = computed(() => {
  if (financeStore.totalBudgetLimit <= 0) return 0
  return Math.round(
    (financeStore.totalBudgetSpent / financeStore.totalBudgetLimit) * 100,
  )
})

function startEdit(id: string, currentLimit: number) {
  editingBudgetId.value = id
  editLimitValue.value = String(currentLimit)
}

function saveEdit(id: string) {
  const numeric = Number(editLimitValue.value)
  if (numeric > 0) {
    financeStore.updateBudgetLimit(id, numeric)
  }
  editingBudgetId.value = null
}

function handleCreateBudget() {
  const numeric = Number(newBudget.limit)
  if (!newBudget.name.trim() || !numeric || numeric <= 0) {
    newBudgetError.value = 'Nama pos dan batas nominal yang valid wajib diisi.'
    return
  }

  newBudgetError.value = ''
  financeStore.addBudgetCategory(newBudget.name, numeric)
  newBudget.name = ''
  newBudget.limit = ''
  isAddOpen.value = false
}
</script>

<template>
  <div class="space-y-6">
    <!-- Top Header -->
    <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h2 class="text-2xl font-extrabold tracking-tight text-ink">
          Budget Bulanan
        </h2>
        <p class="mt-0.5 text-sm text-ink-muted">
          Atur batas pengeluaran tiap kategori agar arus kas tetap terkendali.
        </p>
      </div>

      <button
        type="button"
        class="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-xl border-2 border-ink bg-forest px-4 py-2.5 text-xs font-bold text-lime-brand shadow-[3px_3px_0px_0px_#111814] transition-colors hover:bg-forest-deep sm:self-auto"
        @click="isAddOpen = !isAddOpen"
      >
        <Plus class="h-4 w-4" aria-hidden="true" />
        <span>{{ isAddOpen ? 'Tutup Form' : 'Tambah Pos Budget' }}</span>
      </button>
    </div>

    <!-- Add New Budget Pocket Form -->
    <section
      v-if="isAddOpen"
      class="rounded-2xl border-2 border-ink bg-surface p-5 shadow-[4px_4px_0px_0px_#111814]"
    >
      <h3 class="text-base font-bold text-ink">Buat Pos Budget Baru</h3>
      <form
        class="mt-4 grid gap-3.5 sm:grid-cols-3"
        @submit.prevent="handleCreateBudget"
      >
        <div>
          <label for="budget-name" class="block text-xs font-bold text-ink">
            Nama Pos
          </label>
          <input
            id="budget-name"
            v-model="newBudget.name"
            type="text"
            placeholder="Contoh: Dana Darurat"
            class="mt-1 w-full rounded-xl border-2 border-ink/15 bg-canvas px-3.5 py-2 text-sm font-medium text-ink focus:border-forest focus:bg-surface focus:outline-none"
          />
        </div>

        <div>
          <label for="budget-limit" class="block text-xs font-bold text-ink">
            Batas Bulanan (Rp)
          </label>
          <input
            id="budget-limit"
            v-model="newBudget.limit"
            type="number"
            min="1"
            placeholder="1000000"
            class="mt-1 w-full rounded-xl border-2 border-ink/15 bg-canvas px-3.5 py-2 font-mono text-sm font-medium text-ink focus:border-forest focus:bg-surface focus:outline-none"
          />
        </div>

        <div class="flex items-end">
          <button
            type="submit"
            class="w-full cursor-pointer rounded-xl border-2 border-ink bg-lime-brand px-4 py-2.5 text-xs font-bold text-ink shadow-[2px_2px_0px_0px_#111814] transition-colors hover:bg-lime-soft"
          >
            Simpan Pos Budget
          </button>
        </div>
      </form>
      <p
        v-if="newBudgetError"
        role="alert"
        class="mt-2 text-xs font-semibold text-coral"
      >
        {{ newBudgetError }}
      </p>
    </section>

    <!-- Overall Monthly Budget Summary -->
    <section
      class="rounded-2xl border-2 border-ink bg-forest p-5 text-white shadow-[4px_4px_0px_0px_#111814] sm:p-6"
    >
      <div class="grid gap-4 sm:grid-cols-3">
        <div>
          <p class="text-xs font-semibold text-white/70">Total Dianggarkan</p>
          <p class="mt-1 font-mono text-xl font-extrabold text-white tabular-nums">
            {{ formatRupiah(financeStore.totalBudgetLimit) }}
          </p>
        </div>
        <div>
          <p class="text-xs font-semibold text-white/70">Sudah Terpakai</p>
          <p class="mt-1 font-mono text-xl font-extrabold text-lime-brand tabular-nums">
            {{ formatRupiah(financeStore.totalBudgetSpent) }}
          </p>
        </div>
        <div>
          <p class="text-xs font-semibold text-white/70">Sisa Ruang Budget</p>
          <p
            class="mt-1 font-mono text-xl font-extrabold tabular-nums"
            :class="totalRemaining < 0 ? 'text-coral' : 'text-emerald-300'"
          >
            {{ formatRupiah(totalRemaining) }}
          </p>
        </div>
      </div>

      <div class="mt-5">
        <div class="flex items-center justify-between text-xs text-white/75">
          <span>Total Pemakaian Bulan Ini</span>
          <span class="font-mono font-bold text-white">{{ overallPercentage }}%</span>
        </div>
        <div class="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
          <div
            class="h-full rounded-full bg-lime-brand transition-all duration-300"
            :style="{ width: `${Math.min(100, overallPercentage)}%` }"
          />
        </div>
      </div>
    </section>

    <!-- Budget Pockets Grid -->
    <div class="grid gap-4 sm:grid-cols-2">
      <article
        v-for="item in financeStore.budgetProgressList"
        :key="item.id"
        class="rounded-2xl border-2 border-ink/12 bg-surface p-5"
      >
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-3">
            <span
              class="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-muted text-forest"
            >
              <WalletCards class="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 class="text-base font-bold text-ink">{{ item.name }}</h3>
              <p
                class="text-xs font-semibold"
                :class="
                  item.status === 'over'
                    ? 'text-coral'
                    : item.status === 'waspada'
                      ? 'text-amber-700'
                      : 'text-emerald-700'
                "
              >
                {{
                  item.status === 'over'
                    ? 'Melebihi batas'
                    : item.status === 'waspada'
                      ? 'Hampir penuh'
                      : 'Terkendali'
                }}
              </p>
            </div>
          </div>

          <button
            v-if="editingBudgetId !== item.id"
            type="button"
            class="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-ink/15 px-2.5 py-1 text-xs font-semibold text-ink-muted transition-colors hover:border-ink hover:text-ink"
            @click="startEdit(item.id, item.limit)"
          >
            <Pencil class="h-3 w-3" aria-hidden="true" />
            <span>Ubah</span>
          </button>
        </div>

        <!-- Inline Limit Editor -->
        <div
          v-if="editingBudgetId === item.id"
          class="mt-4 flex items-center gap-2"
        >
          <input
            v-model="editLimitValue"
            type="number"
            min="1"
            aria-label="Nominal batas baru"
            class="w-full rounded-xl border-2 border-forest bg-canvas px-3 py-1.5 font-mono text-sm font-bold text-ink focus:outline-none"
          />
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-1 rounded-xl border-2 border-ink bg-lime-brand px-3 py-1.5 text-xs font-bold text-ink"
            @click="saveEdit(item.id)"
          >
            <Check class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Simpan</span>
          </button>
        </div>

        <!-- Spent vs Limit Figures -->
        <div class="mt-4 flex items-baseline justify-between">
          <p class="font-mono text-lg font-extrabold text-ink tabular-nums">
            {{ formatRupiah(item.spent) }}
          </p>
          <p class="font-mono text-xs font-semibold text-ink-muted tabular-nums">
            Batas {{ formatRupiah(item.limit) }}
          </p>
        </div>

        <div class="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-ink/10">
          <div
            :class="[
              'h-full rounded-full transition-all duration-300',
              item.status === 'over' ? 'bg-coral' : item.colorClass,
            ]"
            :style="{ width: `${Math.min(100, item.percentage)}%` }"
          />
        </div>

        <div class="mt-2 flex items-center justify-between text-xs text-ink-muted">
          <span>
            Sisa:
            <strong
              class="font-mono tabular-nums"
              :class="item.remaining < 0 ? 'text-coral' : 'text-ink'"
            >
              {{ formatRupiah(item.remaining) }}
            </strong>
          </span>
          <span class="font-mono font-bold text-ink">{{ item.percentage }}%</span>
        </div>
      </article>
    </div>
  </div>
</template>
