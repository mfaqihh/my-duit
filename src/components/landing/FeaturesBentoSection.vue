<script setup lang="ts">
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bot,
  CalendarCheck2,
  Camera,
  Check,
  Sparkles,
  WalletCards,
} from 'lucide-vue-next'
</script>

<template>
  <section id="fitur" class="py-20 sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="max-w-2xl">
        <span
          class="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-lime-soft px-3 py-1 text-xs font-bold text-forest"
        >
          <Sparkles class="h-3.5 w-3.5" aria-hidden="true" />
          Fitur Unggulan MyDuit
        </span>
        <h2
          class="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
        >
          Semua alat biar uangmu terkontrol — tanpa bikin pusing kepala.
        </h2>
        <p class="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          Mulai dari bagi budget bulanan, catat arus kas harian, sampai bantuan AI
          buat baca struk foto dan evaluasi akhir bulan.
        </p>
      </div>

      <!-- Asymmetric Bento Grid -->
      <div class="mt-12 grid gap-5 lg:grid-cols-12">
        <!-- Card 1 (Wide 7 cols): Budget Bulanan -->
        <article
          class="group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-ink/12 bg-surface p-6 shadow-tactile transition-all duration-200 hover:border-ink sm:p-8 lg:col-span-7"
        >
          <div>
            <div class="flex items-center justify-between gap-4">
              <span
                class="flex h-12 w-12 items-center justify-center rounded-2xl border border-ink/15 bg-lime-brand text-ink"
              >
                <WalletCards class="h-6 w-6" aria-hidden="true" />
              </span>
              <span
                class="rounded-full bg-surface-muted px-3 py-1 font-mono text-xs font-semibold text-ink-muted"
              >
                01 · Budgeting
              </span>
            </div>

            <h3 class="mt-6 text-2xl font-bold text-ink">
              Rencanakan Budget Bulanan Sesuai Gaya Hidupmu
            </h3>
            <p class="mt-2.5 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Buat pos-pos pengeluaran sesuai kebutuhanmu — dari makan harian,
              tagihan kos, nongkrong, hingga target nabung. MyDuit kasih peringatan
              halus sebelum pos budget-mu jebol.
            </p>
          </div>

          <!-- Micro Widget: Budget Chips -->
          <div class="mt-7 grid gap-3 sm:grid-cols-3">
            <div class="rounded-2xl border border-ink/10 bg-canvas p-3.5">
              <p class="text-xs font-semibold text-ink-muted">Kebutuhan (50%)</p>
              <p class="mt-1 font-mono text-base font-bold text-ink tabular-nums">
                Rp 3.250.000
              </p>
              <div class="mt-2 h-1.5 w-full rounded-full bg-ink/10">
                <div class="h-full w-4/5 rounded-full bg-forest" />
              </div>
            </div>
            <div class="rounded-2xl border border-ink/10 bg-canvas p-3.5">
              <p class="text-xs font-semibold text-ink-muted">Self-Reward (20%)</p>
              <p class="mt-1 font-mono text-base font-bold text-ink tabular-nums">
                Rp 1.300.000
              </p>
              <div class="mt-2 h-1.5 w-full rounded-full bg-ink/10">
                <div class="h-full w-3/5 rounded-full bg-coral" />
              </div>
            </div>
            <div class="rounded-2xl border border-ink/10 bg-canvas p-3.5">
              <p class="text-xs font-semibold text-ink-muted">Tabungan (30%)</p>
              <p class="mt-1 font-mono text-base font-bold text-forest tabular-nums">
                Rp 1.950.000
              </p>
              <div class="mt-2 h-1.5 w-full rounded-full bg-ink/10">
                <div class="h-full w-full rounded-full bg-lime-brand" />
              </div>
            </div>
          </div>
        </article>

        <!-- Card 2 (5 cols, Dark Emerald): Upload Foto / Scan Struk -->
        <article
          class="group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-ink bg-forest p-6 text-white shadow-[6px_6px_0px_0px_#111814] sm:p-8 lg:col-span-5"
        >
          <div>
            <div class="flex items-center justify-between gap-4">
              <span
                class="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-brand text-ink"
              >
                <Camera class="h-6 w-6" aria-hidden="true" />
              </span>
              <span
                class="rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-lime-brand"
              >
                02 · Snap &amp; Track
              </span>
            </div>

            <h3 class="mt-6 text-2xl font-bold text-white">
              Catat Pengeluaran Cuma Modal Upload Foto
            </h3>
            <p class="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-base">
              Habis beli kopi, jajan minimarket, atau transfer QRIS? Jepret atau
              unggah gambarnya. AI langsung mengekstrak nominal, tanggal, dan
              kategori tanpa ngetik manual.
            </p>
          </div>

          <div
            class="mt-7 rounded-2xl border border-white/15 bg-forest-deep/80 p-4"
          >
            <div class="flex items-center justify-between text-xs">
              <span class="font-mono text-white/70">struk_minimarket.jpg</span>
              <span
                class="inline-flex items-center gap-1 rounded-full bg-lime-brand/20 px-2 py-0.5 font-semibold text-lime-brand"
              >
                <Check class="h-3 w-3" aria-hidden="true" />
                Auto-Parsed
              </span>
            </div>
            <div class="mt-3 flex items-baseline justify-between">
              <span class="text-sm font-semibold text-white">Belanja Bulanan</span>
              <span class="font-mono text-lg font-bold text-lime-brand tabular-nums">
                -Rp 142.500
              </span>
            </div>
          </div>
        </article>

        <!-- Card 3 (4 cols): Arus Kas Masuk & Keluar -->
        <article
          class="flex flex-col justify-between rounded-3xl border-2 border-ink/12 bg-surface p-6 shadow-tactile transition-all duration-200 hover:border-ink sm:p-7 lg:col-span-4"
        >
          <div>
            <span
              class="inline-flex rounded-full bg-surface-muted px-3 py-1 font-mono text-xs font-semibold text-ink-muted"
            >
              03 · Cashflow Real-Time
            </span>
            <h3 class="mt-5 text-xl font-bold text-ink">
              Pemasukan &amp; Pengeluaran Selalu Transparan
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">
              Lihat ke mana saja uangmu mengalir setiap hari. Kondisi saldo,
              pemasukan sampingan, dan pengeluaran rutin tampil rapi dalam satu
              pandangan.
            </p>
          </div>

          <div class="mt-6 space-y-2.5">
            <div
              class="flex items-center justify-between rounded-2xl border border-ink/10 bg-canvas px-3.5 py-2.5"
            >
              <div class="flex items-center gap-2.5">
                <span
                  class="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700"
                >
                  <ArrowDownLeft class="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p class="text-xs font-bold text-ink">Proyek Freelance UI</p>
                  <p class="text-[11px] text-ink-muted">Pemasukan · Hari ini</p>
                </div>
              </div>
              <span class="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                +Rp 1.800.000
              </span>
            </div>

            <div
              class="flex items-center justify-between rounded-2xl border border-ink/10 bg-canvas px-3.5 py-2.5"
            >
              <div class="flex items-center gap-2.5">
                <span
                  class="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-coral"
                >
                  <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p class="text-xs font-bold text-ink">Langganan Musik &amp; Cloud</p>
                  <p class="text-[11px] text-ink-muted">Rutin · Kemarin</p>
                </div>
              </div>
              <span class="font-mono text-xs font-bold text-ink tabular-nums">
                -Rp 89.000
              </span>
            </div>
          </div>
        </article>

        <!-- Card 4 (4 cols): AI Financial Planner -->
        <article
          class="flex flex-col justify-between rounded-3xl border-2 border-ink/12 bg-lime-soft/70 p-6 transition-all duration-200 hover:border-ink sm:p-7 lg:col-span-4"
        >
          <div>
            <div class="flex items-center justify-between">
              <span
                class="flex h-11 w-11 items-center justify-center rounded-2xl border border-ink bg-surface text-forest shadow-[2px_2px_0px_0px_#111814]"
              >
                <Bot class="h-5 w-5" aria-hidden="true" />
              </span>
              <span
                class="rounded-full bg-surface px-3 py-1 font-mono text-xs font-semibold text-forest"
              >
                04 · AI Planner
              </span>
            </div>

            <h3 class="mt-5 text-xl font-bold text-ink">
              Bantuan Planning Keuangan Bareng AI
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">
              Mau nabung buat dana darurat, konser, atau upgrade gadget? AI bantu
              susun strategi nabung bulanan yang realistis dari data keuanganmu.
            </p>
          </div>

          <div
            class="mt-6 rounded-2xl border border-ink/15 bg-surface p-3.5 text-xs text-ink"
          >
            <p class="font-bold text-forest">Rekomendasi AI Minggu Ini:</p>
            <p class="mt-1 leading-relaxed text-ink-muted">
              “Sisa budget makanmu masih longgar <strong class="font-mono text-ink">Rp 480 rb</strong>.
              Pindahkan Rp 200 rb ke Target Liburan Bali biar tercapai lebih cepat!”
            </p>
          </div>
        </article>

        <!-- Card 5 (4 cols): Evaluasi Keuangan Akhir Bulan -->
        <article
          class="flex flex-col justify-between rounded-3xl border-2 border-ink/12 bg-surface p-6 shadow-tactile transition-all duration-200 hover:border-ink sm:p-7 lg:col-span-4"
        >
          <div>
            <div class="flex items-center justify-between">
              <span
                class="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-lime-brand"
              >
                <CalendarCheck2 class="h-5 w-5" aria-hidden="true" />
              </span>
              <span
                class="rounded-full bg-surface-muted px-3 py-1 font-mono text-xs font-semibold text-ink-muted"
              >
                05 · Monthly Wrap
              </span>
            </div>

            <h3 class="mt-5 text-xl font-bold text-ink">
              Evaluasi Keuangan Tiap Akhir Bulan
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-muted">
              Dapatkan rapor kesehatan finansial visual setiap akhir bulan: skor
              keuangan, pos paling boros, rasio tabungan, hingga rencana perbaikan
              bulan depan.
            </p>
          </div>

          <div
            class="mt-6 flex items-center justify-between rounded-2xl border border-ink/10 bg-canvas p-3.5"
          >
            <div>
              <p class="text-[11px] font-semibold text-ink-muted">
                Skor Finansialmu
              </p>
              <p class="font-mono text-2xl font-extrabold text-forest">
                86<span class="text-sm font-normal text-ink-muted">/100</span>
              </p>
            </div>
            <span
              class="rounded-xl border border-ink bg-lime-brand px-3 py-1.5 text-xs font-bold text-ink"
            >
              Naik +12 Poin
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
