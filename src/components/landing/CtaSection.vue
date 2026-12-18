<script setup lang="ts">
import { ArrowRight, Sparkles } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
</script>

<template>
  <section id="mulai" class="pb-20 sm:pb-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        class="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-lime-brand px-6 py-12 shadow-[8px_8px_0px_0px_#111814] sm:px-12 sm:py-16"
      >
        <div class="relative mx-auto max-w-2xl text-center">
          <span
            class="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-surface/85 px-3.5 py-1 text-xs font-bold text-ink"
          >
            <Sparkles class="h-3.5 w-3.5 text-forest" aria-hidden="true" />
            Gratis untuk Mulai · Siap dalam 1 Menit
          </span>

          <h2
            class="mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl lg:leading-[1.08]"
          >
            Siap pegang kendali penuh atas duitmu sendiri?
          </h2>

          <p class="mt-4 text-base text-ink/80 sm:text-lg">
            Gabung sekarang dan rasakan betapa santainya punya budget rapi,
            scan struk otomatis, serta evaluasi keuangan akhir bulan dari MyDuit.
          </p>

          <div class="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <RouterLink
              to="/register"
              class="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-forest px-7 py-4 text-base font-bold text-lime-brand shadow-[4px_4px_0px_0px_#111814] transition-all duration-150 hover:-translate-y-0.5 hover:bg-forest-deep active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Mulai Gratis Sekarang
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
