<script setup lang="ts">
import {
  ArrowLeftRight,
  LayoutDashboard,
  LogOut,
  Menu,
  Wallet,
  WalletCards,
  X,
} from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const isMobileSidebarOpen = ref(false)

const navItems = [
  {
    name: 'dashboard-overview',
    label: 'Dashboard',
    to: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'dashboard-transactions',
    label: 'Transaksi',
    to: '/dashboard/transactions',
    icon: ArrowLeftRight,
  },
  {
    name: 'dashboard-budgets',
    label: 'Budget Bulanan',
    to: '/dashboard/budgets',
    icon: WalletCards,
  },
]

const currentPageTitle = computed(() => {
  const match = navItems.find((item) => item.name === route.name)
  return match?.label ?? 'Dashboard'
})

function isActive(routeName: string): boolean {
  return route.name === routeName
}

function handleLogout() {
  authStore.logout()
  isMobileSidebarOpen.value = false
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink lg:flex">
    <!-- Mobile Backdrop -->
    <div
      v-if="isMobileSidebarOpen"
      aria-hidden="true"
      class="fixed inset-0 z-40 bg-ink/40 backdrop-blur-xs lg:hidden"
      @click="isMobileSidebarOpen = false"
    />

    <!-- Sidebar -->
    <aside
      :class="[
        'fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between border-r-2 border-ink bg-forest text-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0',
        isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full',
      ]"
    >
      <!-- Top Brand & Nav -->
      <div>
        <div
          class="flex items-center justify-between border-b border-white/10 px-5 py-4"
        >
          <RouterLink
            to="/dashboard"
            class="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-brand"
            @click="isMobileSidebarOpen = false"
          >
            <span
              class="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-lime-brand text-ink shadow-[2px_2px_0px_0px_#111814]"
            >
              <Wallet class="h-4 w-4" aria-hidden="true" />
            </span>
            <div class="flex flex-col leading-none">
              <span class="font-display text-lg font-extrabold text-white">
                MyDuit
              </span>
              <span class="text-[11px] font-medium text-white/60">
                Desember 2026
              </span>
            </div>
          </RouterLink>

          <button
            type="button"
            class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Tutup sidebar"
            @click="isMobileSidebarOpen = false"
          >
            <X class="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Menu utama aplikasi" class="space-y-1.5 p-3.5">
          <p
            class="px-3 pb-1 text-[11px] font-semibold tracking-wider text-white/45 uppercase"
          >
            Menu Utama
          </p>
          <RouterLink
            v-for="item in navItems"
            :key="item.name"
            :to="item.to"
            :class="[
              'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-lime-brand',
              isActive(item.name)
                ? 'border-2 border-ink bg-lime-brand text-ink shadow-[2px_2px_0px_0px_#111814]'
                : 'text-white/80 hover:bg-white/10 hover:text-white',
            ]"
            @click="isMobileSidebarOpen = false"
          >
            <component :is="item.icon" class="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{{ item.label }}</span>
          </RouterLink>
        </nav>
      </div>

      <!-- Bottom User Card & Logout -->
      <div class="border-t border-white/10 p-3.5">
        <div
          class="flex items-center gap-3 rounded-2xl border border-white/10 bg-forest-deep/80 p-3"
        >
          <span
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime-brand font-display text-xs font-extrabold text-ink"
          >
            {{ authStore.initials }}
          </span>
          <div class="min-w-0 flex-1">
            <p class="truncate text-xs font-bold text-white">
              {{ authStore.user?.name ?? 'Pengguna MyDuit' }}
            </p>
            <p class="truncate text-[11px] text-white/60">
              {{ authStore.user?.email ?? 'demo@myduit.id' }}
            </p>
          </div>
        </div>

        <button
          type="button"
          class="mt-2.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-lime-brand"
          @click="handleLogout"
        >
          <LogOut class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Keluar</span>
        </button>
      </div>
    </aside>

    <!-- Main Workspace Area -->
    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Top Header -->
      <header
        class="sticky top-0 z-30 flex items-center justify-between border-b border-ink/10 bg-canvas/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8"
      >
        <div class="flex items-center gap-3">
          <button
            type="button"
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-ink/15 bg-surface text-ink lg:hidden"
            aria-label="Buka menu sidebar"
            @click="isMobileSidebarOpen = true"
          >
            <Menu class="h-5 w-5" aria-hidden="true" />
          </button>
          <div>
            <h1 class="font-display text-lg font-extrabold text-ink sm:text-xl">
              {{ currentPageTitle }}
            </h1>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <span
            class="hidden rounded-xl border border-ink/12 bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-ink-muted sm:inline-block"
          >
            Periode: Des 2026
          </span>
          <RouterLink
            to="/dashboard/transactions"
            class="inline-flex items-center gap-1.5 rounded-xl border-2 border-ink bg-forest px-3.5 py-2 text-xs font-bold text-lime-brand shadow-[2px_2px_0px_0px_#111814] transition-colors hover:bg-forest-deep"
          >
            + Catat Transaksi
          </RouterLink>
        </div>
      </header>

      <!-- Nested Route Content -->
      <main class="flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-6xl">
          <RouterView />
        </div>
      </main>
    </div>
  </div>
</template>
