<script setup lang="ts">
import { WORKFLOW_STEPS } from '@/data/landingData'
</script>

<template>
  <section
    id="cara-kerja"
    class="border-y border-ink/10 bg-surface-muted/65 py-20 sm:py-24"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div class="max-w-xl">
          <p class="font-mono text-xs font-bold tracking-wider text-forest uppercase">
            Cara Kerja
          </p>
          <h2
            class="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
          >
            Mulai rapiin duit cuma butuh 3 langkah simpel.
          </h2>
        </div>
        <p class="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
          Tanpa spreadsheet rumit, tanpa rumus membingungkan. Cocok buat kamu yang
          baru pertama kali belajar budgeting maupun yang sudah terbiasa mencatat.
        </p>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <div
          v-for="step in WORKFLOW_STEPS"
          :key="step.number"
          class="relative flex flex-col justify-between rounded-3xl border-2 border-ink/12 bg-surface p-6 sm:p-7"
        >
          <div>
            <div class="flex items-center justify-between">
              <span
                class="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink bg-lime-brand font-mono text-base font-extrabold text-ink shadow-[2px_2px_0px_0px_#111814]"
              >
                {{ step.number }}
              </span>
              <span
                class="rounded-full bg-surface-muted px-3 py-1 text-[11px] font-bold text-ink-muted"
              >
                {{ step.highlight }}
              </span>
            </div>

            <h3 class="mt-6 text-xl font-bold text-ink">
              {{ step.title }}
            </h3>
            <p class="mt-2.5 text-sm leading-relaxed text-ink-muted">
              {{ step.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
