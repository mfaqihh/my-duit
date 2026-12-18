<script setup lang="ts">
import { Bot, CheckCircle2, Flame, Sparkles, TrendingUp } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { MONTHLY_EVALUATIONS, formatRupiah } from '@/data/landingData'

const selectedMonthId = ref<string>(MONTHLY_EVALUATIONS[0]!.id)

const currentReport = computed(
  () =>
    MONTHLY_EVALUATIONS.find((item) => item.id === selectedMonthId.value) ??
    MONTHLY_EVALUATIONS[0]!,
)
</script>

<template>
  <section id="evaluasi" class="py-20 sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        class="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-forest p-6 text-white shadow-[8px_8px_0px_0px_#111814] sm:p-10 lg:p-14"
      >
        <!-- Ambient Glow -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lime-brand/20 blur-3xl"
        />

        <div class="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <!-- Left Narrative -->
          <div class="lg:col-span-5">
            <span
              class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-lime-brand"
            >
              <Sparkles class="h-3.5 w-3.5" aria-hidden="true" />
              Evaluasi Akhir Bulan &amp; AI Coach
            </span>

            <h2
              class="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:leading-[1.12]"
            >
              Tahu persis kondisi keuanganmu tiap akhir bulan — mirip
              <span class="text-lime-brand">Money Wrapped</span> pribadi.
            </h2>

            <p class="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
              Nggak perlu lagi bertanya-tanya “perasaan baru gajian, kok duitnya
              hilang?”. MyDuit merangkum arus kas bulananmu secara visual dan
              memberikan evaluasi jujur yang gampang ditindaklanjuti.
            </p>

            <ul class="mt-6 space-y-3 text-sm text-white/90">
              <li class="flex items-start gap-2.5">
                <CheckCircle2
                  class="mt-0.5 h-4 w-4 shrink-0 text-lime-brand"
                  aria-hidden="true"
                />
                <span>Skor kesehatan finansial (0–100) yang jelas dan objektif</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2
                  class="mt-0.5 h-4 w-4 shrink-0 text-lime-brand"
                  aria-hidden="true"
                />
                <span>Deteksi otomatis kategori pengeluaran paling bocor</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2
                  class="mt-0.5 h-4 w-4 shrink-0 text-lime-brand"
                  aria-hidden="true"
                />
                <span>Rekomendasi AI spesifik untuk target tabungan bulan depan</span>
              </li>
            </ul>
          </div>

          <!-- Right Interactive Evaluation Preview -->
          <div class="lg:col-span-7">
            <div
              class="rounded-3xl border border-white/15 bg-forest-deep/90 p-5 sm:p-7"
            >
              <!-- Month Switcher -->
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p class="text-xs font-semibold text-white/60 uppercase">
                    Simulasi Rapor Bulanan
                  </p>
                  <p class="mt-0.5 font-display text-lg font-bold text-white">
                    {{ currentReport.monthLabel }}
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Pilih bulan evaluasi"
                  class="inline-flex rounded-xl bg-white/10 p-1"
                >
                  <button
                    v-for="report in MONTHLY_EVALUATIONS"
                    :key="report.id"
                    type="button"
                    role="tab"
                    :aria-selected="selectedMonthId === report.id"
                    :class="[
                      'cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-lime-brand',
                      selectedMonthId === report.id
                        ? 'bg-lime-brand text-ink'
                        : 'text-white/75 hover:text-white',
                    ]"
                    @click="selectedMonthId = report.id"
                  >
                    {{ report.monthLabel.split(' ')[0] }}
                  </button>
                </div>
              </div>

              <!-- Key Metrics Row -->
              <div class="mt-6 grid gap-3 sm:grid-cols-3">
                <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p class="text-xs text-white/65">Skor Finansial</p>
                  <div class="mt-1 flex items-baseline gap-1.5">
                    <span class="font-mono text-3xl font-extrabold text-lime-brand">
                      {{ currentReport.healthScore }}
                    </span>
                    <span class="font-mono text-xs text-white/50">/100</span>
                  </div>
                  <p class="mt-1 text-xs font-semibold text-emerald-300">
                    {{ currentReport.scoreBadge }}
                  </p>
                </div>

                <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p class="text-xs text-white/65">Berhasil Disimpan</p>
                  <p
                    class="mt-1 font-mono text-xl font-bold text-white tabular-nums"
                  >
                    {{ formatRupiah(currentReport.savedAmount) }}
                  </p>
                  <p
                    class="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-lime-brand"
                  >
                    <TrendingUp class="h-3.5 w-3.5" aria-hidden="true" />
                    {{ currentReport.savingsRate }}% dari pemasukan
                  </p>
                </div>

                <div class="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p class="text-xs text-white/65">Pengeluaran Terbesar</p>
                  <p class="mt-1 text-sm font-bold text-coral">
                    {{ currentReport.topLeakCategory }}
                  </p>
                  <p
                    class="mt-1 inline-flex items-center gap-1 font-mono text-xs text-white/75 tabular-nums"
                  >
                    <Flame class="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                    {{ formatRupiah(currentReport.topLeakAmount) }}
                  </p>
                </div>
              </div>

              <!-- Allocation Bar -->
              <div class="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-white/80">
                    Komposisi Arus Kas ({{ formatRupiah(currentReport.totalIncome) }})
                  </span>
                  <span class="font-mono text-white/60 tabular-nums">
                    Keluar: {{ formatRupiah(currentReport.totalExpense) }}
                  </span>
                </div>

                <div class="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    v-for="segment in currentReport.breakdown"
                    :key="segment.label"
                    :class="['h-full transition-all duration-500', segment.colorClass]"
                    :style="{ width: `${segment.percentage}%` }"
                  />
                </div>

                <div class="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                  <div
                    v-for="segment in currentReport.breakdown"
                    :key="segment.label"
                    class="flex items-center gap-2 text-white/80"
                  >
                    <span
                      :class="['h-2.5 w-2.5 rounded-full', segment.colorClass]"
                      aria-hidden="true"
                    />
                    <span>{{ segment.label }}</span>
                    <span class="font-mono font-bold text-white">
                      {{ segment.percentage }}%
                    </span>
                  </div>
                </div>
              </div>

              <!-- AI Advice Box -->
              <div
                class="mt-4 flex items-start gap-3 rounded-2xl border border-lime-brand/30 bg-lime-brand/10 p-4"
              >
                <span
                  class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-lime-brand text-ink"
                >
                  <Bot class="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p class="text-xs font-bold text-lime-brand">
                    Evaluasi &amp; Saran AI MyDuit
                  </p>
                  <p class="mt-1 text-xs leading-relaxed text-white/90 sm:text-sm">
                    {{ currentReport.aiTip }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
