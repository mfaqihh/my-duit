<script setup lang="ts">
import { Bot, Camera, CheckCircle2, Wallet } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

interface AuthLayoutProps {
  sideTitle: string
  sideDescription: string
}

defineProps<AuthLayoutProps>()

const highlights = [
  {
    icon: Wallet,
    title: 'Budget Bulanan Fleksibel',
    desc: 'Bagi pos kebutuhan, nongkrong, sampai tabungan dalam 1 menit.',
  },
  {
    icon: Camera,
    title: 'Catat Cukup Upload Foto Struk',
    desc: 'AI baca nominal dan kategori pengeluaran otomatis tanpa ribet.',
  },
  {
    icon: Bot,
    title: 'AI Planner & Rapor Akhir Bulan',
    desc: 'Dapat insight personal biar finansial makin sehat tiap bulan.',
  },
]
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink lg:grid lg:h-screen lg:grid-cols-12 lg:overflow-hidden">
    <!-- Left Editorial Showcase Panel (Desktop) -->
    <aside
      class="relative hidden overflow-hidden border-r-2 border-ink bg-forest p-8 text-white lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:p-12"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lime-brand/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl"
      />

      <!-- Brand Logo (links back to Landing Page) -->
      <div class="relative flex items-center">
        <RouterLink
          to="/"
          aria-label="Kembali ke beranda MyDuit"
          class="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-brand"
        >
          <span
            class="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-lime-brand text-ink shadow-[2px_2px_0px_0px_#111814]"
          >
            <Wallet class="h-5 w-5" aria-hidden="true" />
          </span>
          <span class="font-display text-xl font-extrabold tracking-tight text-white">
            MyDuit
          </span>
        </RouterLink>
      </div>

      <!-- Main Pitch -->
      <div class="relative my-6">
        <h2
          class="text-3xl font-extrabold tracking-tight text-white xl:text-[2.15rem] xl:leading-[1.12]"
        >
          {{ sideTitle }}
        </h2>
        <p class="mt-3 text-sm leading-relaxed text-white/75">
          {{ sideDescription }}
        </p>

        <!-- Feature Highlights -->
        <div class="mt-6 space-y-3">
          <div
            v-for="item in highlights"
            :key="item.title"
            class="flex items-start gap-3 rounded-2xl border border-white/12 bg-forest-deep/75 p-3.5"
          >
            <span
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime-brand text-ink"
            >
              <component :is="item.icon" class="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p class="text-sm font-bold text-white">{{ item.title }}</p>
              <p class="mt-0.5 text-xs leading-relaxed text-white/70">
                {{ item.desc }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Mini Proof -->
      <div
        class="relative flex items-center gap-2 rounded-2xl border border-lime-brand/30 bg-lime-brand/10 px-4 py-2.5 text-xs text-white/90"
      >
        <CheckCircle2 class="h-4 w-4 shrink-0 text-lime-brand" aria-hidden="true" />
        <span>Data keuangan terenkripsi &amp; 100% privasi milikmu</span>
      </div>
    </aside>

    <!-- Right Form Panel -->
    <main
      class="relative flex min-h-screen flex-col justify-between bg-dot-grid px-4 py-5 sm:px-8 lg:col-span-7 lg:min-h-0 lg:overflow-y-auto lg:px-10 lg:py-6"
    >
      <!-- Mobile Brand Bar -->
      <div class="flex items-center lg:hidden">
        <RouterLink to="/" class="inline-flex items-center gap-2">
          <span
            class="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-lime-brand text-ink shadow-[2px_2px_0px_0px_#111814]"
          >
            <Wallet class="h-4 w-4" aria-hidden="true" />
          </span>
          <span class="font-display text-lg font-extrabold text-ink">MyDuit</span>
        </RouterLink>
      </div>

      <!-- Centered Compact Form Slot -->
      <div class="mx-auto my-auto w-full max-w-[29rem] py-4 lg:py-2">
        <div
          class="rounded-3xl border-2 border-ink bg-surface p-5 shadow-[6px_6px_0px_0px_#111814] sm:p-6"
        >
          <slot />
        </div>
      </div>

      <!-- Subtle Footer -->
      <p class="text-center text-xs text-ink-muted">
        © {{ new Date().getFullYear() }} MyDuit · Atur duit lebih tenang, setiap hari.
      </p>
    </main>
  </div>
</template>
