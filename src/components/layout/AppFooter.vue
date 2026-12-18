<script setup lang="ts">
import { Wallet } from 'lucide-vue-next'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-ink/10 bg-surface">
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div
        class="flex flex-col justify-between gap-8 md:flex-row md:items-center"
      >
        <div class="max-w-sm">
          <a href="#beranda" class="inline-flex items-center gap-2.5">
            <span
              class="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-lime-brand text-ink"
            >
              <Wallet class="h-4 w-4" aria-hidden="true" />
            </span>
            <span class="font-display text-lg font-extrabold text-ink">
              MyDuit
            </span>
          </a>
          <p class="mt-3 text-sm leading-relaxed text-ink-muted">
            Platform perencanaan dan pengelolaan keuangan modern yang bikin atur
            budget, catat transaksi, dan evaluasi akhir bulan jadi semudah scroll
            media sosial.
          </p>
        </div>

        <nav
          aria-label="Navigasi footer"
          class="flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-ink-muted"
        >
          <a href="#fitur" class="transition-colors hover:text-ink">Fitur</a>
          <a href="#cara-kerja" class="transition-colors hover:text-ink">Cara Kerja</a>
          <a href="#evaluasi" class="transition-colors hover:text-ink">Evaluasi AI</a>
          <a href="#faq" class="transition-colors hover:text-ink">FAQ</a>
        </nav>
      </div>

      <div
        class="mt-10 flex flex-col items-start justify-between gap-3 border-t border-ink/10 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center"
      >
        <p>© {{ currentYear }} MyDuit. Dibangun untuk masa depan finansial yang lebih tenang.</p>
        <!-- <p class="font-mono text-[11px]">Vue 3 · TypeScript · Tailwind CSS v4</p> -->
      </div>
    </div>
  </footer>
</template>
