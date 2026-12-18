<script setup lang="ts">
import {
  ArrowRight,
  Bot,
  Camera,
  CheckCircle2,
  PieChart,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  DEMO_BUDGET_POCKETS,
  DEMO_RECEIPT_ITEMS,
  PREVIEW_TABS,
  formatRupiah,
} from '@/data/landingData'
import type { PreviewTabId } from '@/types/landing'

const activeTab = ref<PreviewTabId>('budget')

const receiptTotal = computed(() =>
  DEMO_RECEIPT_ITEMS.reduce((sum, item) => sum + item.price * item.qty, 0),
)

const totalSpent = computed(() =>
  DEMO_BUDGET_POCKETS.reduce((sum, item) => sum + item.spent, 0),
)

const totalLimit = computed(() =>
  DEMO_BUDGET_POCKETS.reduce((sum, item) => sum + item.limit, 0),
)
</script>

<template>
  <section
    id="beranda"
    class="relative overflow-hidden border-b border-ink/10 bg-dot-grid pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
  >
    <!-- Soft decorative aura -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-lime-brand/35 blur-3xl"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl"
    />

    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <!-- Left Copy Column -->
        <div class="lg:col-span-6">
          <h1
            class="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
          >
            Atur duit tanpa ribet,
            <span class="relative inline-block">
              <span class="relative z-10">anti boncos</span>
              <span
                aria-hidden="true"
                class="absolute inset-x-0 bottom-1 -z-0 h-3.5 -rotate-1 rounded-sm bg-lime-brand"
              />
            </span>
            di akhir bulan.
          </h1>

          <p class="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            <strong>MyDuit</strong> bikin perencanaan budget bulanan, catat pemasukan
            &amp; pengeluaran, scan struk cukup pakai foto, sampai evaluasi keuangan
            akhir bulan bareng AI — semuanya terasa ringan dan langsung kebaca.
          </p>

          <!-- Primary & Secondary CTA -->
          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <RouterLink
              to="/register"
              class="inline-flex items-center gap-2 rounded-2xl border-2 border-ink bg-forest px-6 py-3.5 text-base font-bold text-lime-brand shadow-[4px_4px_0px_0px_#111814] hover:bg-forest-deep active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              Mulai Atur Keuangan
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </RouterLink>
            <a
              href="#fitur"
              class="inline-flex items-center gap-2 rounded-2xl border-2 border-ink/20 bg-surface px-5 py-3.5 text-base font-bold text-ink transition-colors hover:border-ink hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-forest"
            >
              Lihat Fitur Lengkap
            </a>
          </div>

          <!-- Product Highlights Strip -->
          <div
            class="mt-9 grid grid-cols-3 gap-4 border-t border-ink/10 pt-6 sm:max-w-lg"
          >
            <div>
              <p class="font-mono text-lg font-bold text-ink sm:text-xl">
                &lt; 3 dtk
              </p>
              <p class="mt-0.5 text-xs text-ink-muted">Scan struk via foto</p>
            </div>
            <div>
              <p class="font-mono text-lg font-bold text-ink sm:text-xl">
                Tiap Bulan
              </p>
              <p class="mt-0.5 text-xs text-ink-muted">Rapor &amp; skor finansial</p>
            </div>
            <div>
              <p class="font-mono text-lg font-bold text-ink sm:text-xl">
                AI Planner
              </p>
              <p class="mt-0.5 text-xs text-ink-muted">Bantu atur target nabung</p>
            </div>
          </div>
        </div>

        <!-- Right Interactive Live Preview Column -->
        <div class="lg:col-span-6">
          <div class="relative mx-auto max-w-xl lg:max-w-none">
            <!-- Floating Badge Top Right -->
            <div
              class="animate-float-slow absolute -top-5 -right-2 z-20 hidden items-center gap-2 rounded-2xl border-2 border-ink bg-lime-brand px-3.5 py-2 text-xs font-bold text-ink shadow-[3px_3px_0px_0px_#111814] sm:inline-flex"
            >
              <Sparkles class="h-4 w-4" aria-hidden="true" />
              <span>Coba klik tab di bawah!</span>
            </div>

            <!-- Interactive App Preview Card -->
            <div
              class="overflow-hidden rounded-3xl border-2 border-ink bg-surface shadow-[8px_8px_0px_0px_#111814]"
            >
              <!-- Card Top Header -->
              <div
                class="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-forest px-5 py-4 text-white"
              >
                <div class="flex items-center gap-2.5">
                  <span
                    class="flex h-8 w-8 items-center justify-center rounded-lg bg-lime-brand text-ink"
                  >
                    <Wallet class="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p class="text-xs font-medium text-white/70">
                      Ringkasan Bulan Ini
                    </p>
                    <p class="font-mono text-base font-bold tabular-nums">
                      Sisa Aman: Rp 2.290.000
                    </p>
                  </div>
                </div>
                <span
                  class="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-lime-brand"
                >
                  <TrendingUp class="h-3.5 w-3.5" aria-hidden="true" />
                  Skor 86/100
                </span>
              </div>

              <!-- Interactive Mode Switcher -->
              <div
                role="tablist"
                aria-label="Simulasi fitur MyDuit"
                class="grid grid-cols-4 gap-1.5 border-b border-ink/10 bg-surface-muted/80 p-2"
              >
                <button
                  v-for="tab in PREVIEW_TABS"
                  :key="tab.id"
                  type="button"
                  role="tab"
                  :aria-selected="activeTab === tab.id"
                  :class="[
                    'cursor-pointer rounded-xl px-2 py-2 text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-forest',
                    activeTab === tab.id
                      ? 'border border-ink bg-lime-brand text-ink shadow-[2px_2px_0px_0px_#111814]'
                      : 'text-ink-muted hover:bg-surface hover:text-ink',
                  ]"
                  @click="activeTab = tab.id"
                >
                  {{ tab.shortLabel }}
                </button>
              </div>

              <!-- Dynamic Tab Content -->
              <div class="min-h-[325px] p-5 sm:p-6">
                <!-- TAB 1: Budget Bulanan -->
                <div v-if="activeTab === 'budget'" class="space-y-4">
                  <div class="flex items-end justify-between">
                    <div>
                      <p class="text-xs font-semibold tracking-wide text-ink-muted uppercase">
                        Alokasi Budget Desember
                      </p>
                      <p class="mt-0.5 font-mono text-xl font-bold text-ink tabular-nums">
                        {{ formatRupiah(totalSpent) }}
                        <span class="text-xs font-normal text-ink-muted">
                          / {{ formatRupiah(totalLimit) }}
                        </span>
                      </p>
                    </div>
                    <span
                      class="rounded-lg bg-lime-soft px-2.5 py-1 text-xs font-bold text-forest"
                    >
                      On Track
                    </span>
                  </div>

                  <div class="space-y-3">
                    <div
                      v-for="pocket in DEMO_BUDGET_POCKETS"
                      :key="pocket.id"
                      class="rounded-2xl border border-ink/10 bg-canvas p-3"
                    >
                      <div class="flex items-center justify-between text-xs">
                        <span class="font-bold text-ink">{{ pocket.name }}</span>
                        <span class="font-mono font-semibold text-ink-muted tabular-nums">
                          {{ formatRupiah(pocket.spent) }} / {{ formatRupiah(pocket.limit) }}
                        </span>
                      </div>
                      <div
                        class="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink/10"
                      >
                        <div
                          :class="['h-full rounded-full transition-all duration-500', pocket.accentClass]"
                          :style="{
                            width: `${Math.min(100, Math.round((pocket.spent / pocket.limit) * 100))}%`,
                          }"
                        />
                      </div>
                      <p class="mt-1.5 text-[11px] font-medium text-ink-muted">
                        {{ pocket.statusLabel }}
                      </p>
                    </div>
                  </div>
                </div>

                <!-- TAB 2: Scan Struk Foto -->
                <div v-else-if="activeTab === 'scan'" class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <span
                        class="flex h-8 w-8 items-center justify-center rounded-xl bg-forest text-lime-brand"
                      >
                        <Camera class="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p class="text-sm font-bold text-ink">
                          AI Receipt Scanner
                        </p>
                        <p class="text-xs text-ink-muted">
                          Upload foto struk → otomatis tercatat
                        </p>
                      </div>
                    </div>
                    <span
                      class="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800"
                    >
                      Terdeteksi 99%
                    </span>
                  </div>

                  <div class="grid gap-3 sm:grid-cols-5">
                    <!-- Fake Receipt Visual -->
                    <div
                      class="relative overflow-hidden rounded-2xl border-2 border-dashed border-ink/25 bg-surface-muted p-3 sm:col-span-2"
                    >
                      <div
                        aria-hidden="true"
                        class="animate-scan-beam pointer-events-none absolute inset-x-2 h-0.5 bg-emerald-500 shadow-[0_0_10px_#10b981]"
                      />
                      <p class="font-mono text-[10px] font-bold text-ink uppercase">
                        KOPI SENJA JKT
                      </p>
                      <p class="font-mono text-[9px] text-ink-muted">
                        17/12/2026 · 14:12
                      </p>
                      <div class="my-2 border-t border-dashed border-ink/20" />
                      <div class="space-y-1 font-mono text-[10px] text-ink">
                        <div class="flex justify-between">
                          <span>1x Aren Latte</span>
                          <span>28k</span>
                        </div>
                        <div class="flex justify-between">
                          <span>1x Croissant</span>
                          <span>24k</span>
                        </div>
                        <div class="flex justify-between text-ink-muted">
                          <span>PB1 10%</span>
                          <span>5.2k</span>
                        </div>
                      </div>
                      <div class="my-2 border-t border-dashed border-ink/20" />
                      <div class="flex justify-between font-mono text-[11px] font-bold text-ink">
                        <span>TOTAL</span>
                        <span>57.200</span>
                      </div>
                    </div>

                    <!-- Extracted Structured Output -->
                    <div
                      class="flex flex-col justify-between rounded-2xl border border-ink/10 bg-canvas p-3.5 sm:col-span-3"
                    >
                      <div class="space-y-2">
                        <div class="flex items-center justify-between text-xs">
                          <span class="text-ink-muted">Kategori otomatis</span>
                          <span
                            class="rounded-md bg-lime-brand px-2 py-0.5 font-bold text-ink"
                          >
                            Makan &amp; Ngopi
                          </span>
                        </div>
                        <div
                          v-for="item in DEMO_RECEIPT_ITEMS"
                          :key="item.name"
                          class="flex items-center justify-between text-xs"
                        >
                          <span class="text-ink">{{ item.name }}</span>
                          <span class="font-mono font-semibold text-ink tabular-nums">
                            {{ formatRupiah(item.price) }}
                          </span>
                        </div>
                      </div>
                      <div
                        class="mt-3 flex items-center justify-between border-t border-ink/10 pt-2.5"
                      >
                        <div>
                          <p class="text-[11px] text-ink-muted">Total Masuk Catatan</p>
                          <p class="font-mono text-base font-bold text-forest tabular-nums">
                            {{ formatRupiah(receiptTotal) }}
                          </p>
                        </div>
                        <span
                          class="inline-flex items-center gap-1 rounded-xl bg-forest px-3 py-1.5 text-xs font-bold text-lime-brand"
                        >
                          <CheckCircle2 class="h-3.5 w-3.5" aria-hidden="true" />
                          Tersimpan
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- TAB 3: AI Planner -->
                <div v-else-if="activeTab === 'ai'" class="space-y-4">
                  <div class="flex items-center gap-2.5">
                    <span
                      class="flex h-8 w-8 items-center justify-center rounded-xl bg-lime-brand text-ink"
                    >
                      <Bot class="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p class="text-sm font-bold text-ink">MyDuit AI Planner</p>
                      <p class="text-xs text-ink-muted">
                        Rencana personal sesuai arus kas aslimu
                      </p>
                    </div>
                  </div>

                  <div class="space-y-3">
                    <!-- User Prompt Bubble -->
                    <div
                      class="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-forest px-4 py-2.5 text-xs leading-relaxed text-white"
                    >
                      “Gajiku Rp 6,5 jt/bulan. Pengen nabung beli laptop Rp 12 jt
                      dalam 8 bulan tapi tetap bisa nongkrong weekend, gimana
                      aturannya?”
                    </div>

                    <!-- AI Response Card -->
                    <div
                      class="rounded-2xl rounded-tl-sm border border-ink/15 bg-canvas p-4 text-xs leading-relaxed text-ink"
                    >
                      <p class="font-bold text-forest">
                        ✨ Rencana Realistis untuk Kamu:
                      </p>
                      <ul class="mt-2 space-y-1.5 text-ink-muted">
                        <li class="flex items-start gap-2">
                          <span class="font-mono font-bold text-ink">•</span>
                          <span>
                            Sisihkan <strong class="font-mono text-ink">Rp 1.500.000/bln</strong>
                            otomatis di awal gajian ke pos <em>Goal Laptop</em>.
                          </span>
                        </li>
                        <li class="flex items-start gap-2">
                          <span class="font-mono font-bold text-ink">•</span>
                          <span>
                            Pos <em>Nongkrong Weekend</em> tetap aman di
                            <strong class="font-mono text-ink">Rp 650.000/bln</strong>
                            (~Rp 162 rb/minggu).
                          </span>
                        </li>
                        <li class="flex items-start gap-2">
                          <span class="font-mono font-bold text-ink">•</span>
                          <span>
                            Estimasi tercapai: <strong class="text-forest">Agustus 2027</strong>
                            tanpa ganggu dana darurat.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <!-- TAB 4: Evaluasi Bulan -->
                <div v-else class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <span
                        class="flex h-8 w-8 items-center justify-center rounded-xl bg-forest text-lime-brand"
                      >
                        <PieChart class="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p class="text-sm font-bold text-ink">
                          Rapor Keuangan Akhir Bulan
                        </p>
                        <p class="text-xs text-ink-muted">
                          Ringkasan otomatis tiap tanggal 30
                        </p>
                      </div>
                    </div>
                    <span
                      class="rounded-lg bg-lime-brand px-2.5 py-1 font-mono text-xs font-bold text-ink"
                    >
                      A- (86)
                    </span>
                  </div>

                  <div class="grid grid-cols-2 gap-3">
                    <div class="rounded-2xl border border-ink/10 bg-canvas p-3.5">
                      <p class="text-[11px] font-medium text-ink-muted">
                        Rasio Tabungan
                      </p>
                      <p class="mt-1 font-mono text-2xl font-bold text-forest">
                        34%
                      </p>
                      <p class="mt-0.5 text-[11px] font-semibold text-emerald-700">
                        +6% dari bulan lalu
                      </p>
                    </div>
                    <div class="rounded-2xl border border-ink/10 bg-canvas p-3.5">
                      <p class="text-[11px] font-medium text-ink-muted">
                        Kebocoran Terbesar
                      </p>
                      <p class="mt-1 text-sm font-bold text-coral">
                        Pesan Antar Makanan
                      </p>
                      <p class="mt-0.5 font-mono text-xs text-ink-muted tabular-nums">
                        Rp 685.000 (16% total)
                      </p>
                    </div>
                  </div>

                  <div
                    class="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-xs text-forest"
                  >
                    <ShieldCheck class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p>
                      <strong>Insight AI:</strong> Pengeluaran pokokmu super stabil!
                      Kurangi jajan larut malam 2x seminggu untuk hemat ekstra
                      <span class="font-mono font-bold">Rp 240.000</span> bulan depan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
