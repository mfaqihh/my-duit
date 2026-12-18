<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import { ref } from 'vue'
import { FAQ_ITEMS } from '@/data/landingData'

const openItemId = ref<string | null>(FAQ_ITEMS[0]?.id ?? null)

function toggleItem(id: string) {
  openItemId.value = openItemId.value === id ? null : id
}
</script>

<template>
  <section id="faq" class="py-16 sm:py-24">
    <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <p class="font-mono text-xs font-bold tracking-wider text-forest uppercase">
          Pertanyaan Umum
        </p>
        <h2
          class="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
        >
          Masih ada yang bikin penasaran?
        </h2>
        <p class="mx-auto mt-3 max-w-xl text-sm text-ink-muted sm:text-base">
          Jawaban singkat dan jujur soal cara kerja MyDuit untuk membantu keuanganmu
          sehari-hari.
        </p>
      </div>

      <div class="mt-10 space-y-3">
        <div
          v-for="item in FAQ_ITEMS"
          :key="item.id"
          class="overflow-hidden rounded-2xl border-2 border-ink/12 bg-surface transition-colors"
          :class="{ 'border-ink': openItemId === item.id }"
        >
          <button
            type="button"
            class="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-forest sm:px-6 sm:py-5"
            :aria-expanded="openItemId === item.id"
            :aria-controls="`faq-panel-${item.id}`"
            @click="toggleItem(item.id)"
          >
            <span class="font-display text-base font-bold text-ink sm:text-lg">
              {{ item.question }}
            </span>
            <ChevronDown
              class="h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200"
              :class="{ 'rotate-180 text-forest': openItemId === item.id }"
              aria-hidden="true"
            />
          </button>

          <div
            v-show="openItemId === item.id"
            :id="`faq-panel-${item.id}`"
            class="border-t border-ink/10 px-5 py-4 text-sm leading-relaxed text-ink-muted sm:px-6 sm:py-5 sm:text-base"
          >
            {{ item.answer }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
