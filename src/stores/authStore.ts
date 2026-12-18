import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { AuthUser } from '@/types/finance'

const STORAGE_KEY = 'myduit_demo_user'

function loadStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

function deriveNameFromEmail(email: string): string {
  const localPart = email.split('@')[0] ?? 'Pengguna'
  return localPart
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(loadStoredUser())

  const isAuthenticated = computed(() => user.value !== null)

  const initials = computed(() => {
    const name = user.value?.name ?? 'MD'
    const parts = name.trim().split(/\s+/)
    return parts
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('')
  })

  function login(email: string, fullName?: string) {
    const nextUser: AuthUser = {
      email: email.trim(),
      name: fullName?.trim() || deriveNameFromEmail(email.trim()),
    }
    user.value = nextUser
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
  }

  function logout() {
    user.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  return {
    user,
    isAuthenticated,
    initials,
    login,
    logout,
  }
})
