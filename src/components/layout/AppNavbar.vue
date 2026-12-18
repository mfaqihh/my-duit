<script setup lang="ts">
import { Menu, Sparkles, Wallet, X } from 'lucide-vue-next'
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useActiveSection } from '@/composables/useActiveSection'

const isMobileMenuOpen = ref(false)

const navLinks = [
  { id: 'fitur', label: 'Fitur', href: '#fitur' },
  { id: 'cara-kerja', label: 'Cara Kerja', href: '#cara-kerja' },
  { id: 'evaluasi', label: 'Evaluasi AI', href: '#evaluasi' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
] as const

const { activeSection, setActiveSection } = useActiveSection([
  'beranda',
  ...navLinks.map((link) => link.id),
])

function isSectionActive(id: string): boolean {
  return activeSection.value === id
}

function handleNavClick(id: string) {
  setActiveSection(id)
  isMobileMenuOpen.value = false
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-ink/10 bg-canvas/85 backdrop-blur-md"
  >
    <div
      class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
    >
      <!-- Brand Logo -->
      <a
        href="#beranda"
        class="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        @click="setActiveSection('beranda')"
      >
        <span
          class="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-lime-brand text-ink shadow-[2px_2px_0px_0px_#111814]"
        >
          <Wallet class="h-5 w-5" aria-hidden="true" />
        </span>
        <div class="flex flex-col leading-none">
          <span class="font-display text-xl font-extrabold tracking-tight text-ink">
            MyDuit
          </span>
          <span class="text-[11px] font-medium text-ink-muted">
            Smart Money OS
          </span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav aria-label="Navigasi utama" class="hidden items-center gap-1 md:flex">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          :aria-current="isSectionActive(link.id) ? 'location' : undefined"
          :class="[
            'relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-forest',
            isSectionActive(link.id)
              ? 'bg-lime-soft text-forest font-bold'
              : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
          ]"
          @click="handleNavClick(link.id)"
        >
          <span>{{ link.label }}</span>
          <span
            v-if="isSectionActive(link.id)"
            aria-hidden="true"
            class="absolute inset-x-3.5 bottom-1 h-0.5 rounded-full bg-forest"
          />
        </a>
      </nav>

      <!-- Desktop Actions -->
      <div class="hidden items-center gap-3 md:flex">
        <RouterLink
          to="/login"
          class="rounded-xl px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-forest"
        >
          Masuk
        </RouterLink>
        <RouterLink
          to="/register"
          class="inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-forest px-4 py-2 text-sm font-bold text-lime-brand shadow-[3px_3px_0px_0px_#111814] transition-colors duration-150 hover:bg-forest-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          <Sparkles class="h-4 w-4" aria-hidden="true" />
          Coba Gratis
        </RouterLink>
      </div>

      <!-- Mobile Menu Button -->
      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/15 bg-surface text-ink md:hidden focus-visible:outline-2 focus-visible:outline-forest"
        :aria-expanded="isMobileMenuOpen"
        aria-controls="mobile-navigation"
        aria-label="Buka menu navigasi"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <X v-if="isMobileMenuOpen" class="h-5 w-5" aria-hidden="true" />
        <Menu v-else class="h-5 w-5" aria-hidden="true" />
      </button>
    </div>

    <!-- Mobile Navigation Panel -->
    <div
      v-if="isMobileMenuOpen"
      id="mobile-navigation"
      class="border-t border-ink/10 bg-canvas px-4 pt-3 pb-5 md:hidden"
    >
      <nav aria-label="Navigasi mobile" class="flex flex-col gap-1">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          :aria-current="isSectionActive(link.id) ? 'location' : undefined"
          :class="[
            'rounded-xl px-3.5 py-2.5 text-base font-semibold transition-colors',
            isSectionActive(link.id)
              ? 'border-l-4 border-forest bg-lime-soft font-bold text-forest'
              : 'text-ink hover:bg-surface-muted',
          ]"
          @click="handleNavClick(link.id)"
        >
          {{ link.label }}
        </a>
      </nav>
      <div class="mt-4 flex flex-col gap-2.5 border-t border-ink/10 pt-4">
        <RouterLink
          to="/login"
          class="w-full rounded-xl border border-ink/15 bg-surface py-2.5 text-center text-sm font-bold text-ink"
          @click="closeMobileMenu"
        >
          Masuk ke Akun
        </RouterLink>
        <RouterLink
          to="/register"
          class="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-2 border-ink bg-forest py-2.5 text-sm font-bold text-lime-brand shadow-[3px_3px_0px_0px_#111814]"
          @click="closeMobileMenu"
        >
          <Sparkles class="h-4 w-4" aria-hidden="true" />
          Coba Gratis
        </RouterLink>
      </div>
    </div>
  </header>
</template>
