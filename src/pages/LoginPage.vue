<script setup lang="ts">
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-vue-next'
import { reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import AuthLayout from '@/components/auth/AuthLayout.vue'
import { loginSchema, type LoginFormValues } from '@/schemas/authSchema'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive<LoginFormValues>({
  email: '',
  password: '',
  rememberMe: false,
})

const errors = reactive<Partial<Record<keyof LoginFormValues, string>>>({})
const showPassword = ref(false)
const isSubmitting = ref(false)

function clearFieldError(field: keyof LoginFormValues) {
  errors[field] = undefined
}

async function handleLogin() {
  errors.email = undefined
  errors.password = undefined

  const parsed = loginSchema.safeParse(form)
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof LoginFormValues | undefined
      if (key && !errors[key]) {
        errors[key] = issue.message
      }
    }
    return
  }

  isSubmitting.value = true
  await new Promise((resolve) => setTimeout(resolve, 250))
  authStore.login(parsed.data.email)
  isSubmitting.value = false
  await router.push('/dashboard')
}
</script>

<template>
  <AuthLayout
    side-title="Lanjutkan kebiasaan finansial sehatmu hari ini."
    side-description="Pantau sisa budget bulanan, cek arus kas terbaru, dan lihat rekomendasi AI untuk target tabunganmu."
  >
    <div>
      <h1 class="text-2xl font-extrabold tracking-tight text-ink sm:text-[1.75rem]">
        Masuk ke MyDuit
      </h1>
      <p class="mt-1 text-sm text-ink-muted">
        Masukkan email dan password akunmu untuk melanjutkan.
      </p>
    </div>

    <form class="mt-5 space-y-3.5" novalidate @submit.prevent="handleLogin">
      <!-- Email -->
      <div>
        <label for="login-email" class="block text-xs font-bold text-ink">
          Alamat Email
        </label>
        <div class="relative mt-1">
          <Mail
            class="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="login-email"
            v-model="form.email"
            type="email"
            autocomplete="email"
            placeholder="nama@email.com"
            :aria-invalid="Boolean(errors.email)"
            :aria-describedby="errors.email ? 'login-email-error' : undefined"
            class="w-full rounded-xl border-2 bg-canvas py-2.5 pr-4 pl-10 text-sm font-medium text-ink placeholder:text-ink-muted/70 transition-colors focus:border-forest focus:bg-surface focus:outline-none"
            :class="errors.email ? 'border-coral' : 'border-ink/15'"
            @input="clearFieldError('email')"
          />
        </div>
        <p
          v-if="errors.email"
          id="login-email-error"
          role="alert"
          class="mt-1 text-xs font-semibold text-coral"
        >
          {{ errors.email }}
        </p>
      </div>

      <!-- Password -->
      <div>
        <div class="flex items-center justify-between">
          <label for="login-password" class="block text-xs font-bold text-ink">
            Password
          </label>
          <button
            type="button"
            class="cursor-pointer text-xs font-semibold text-forest hover:underline focus-visible:outline-2 focus-visible:outline-forest"
          >
            Lupa password?
          </button>
        </div>
        <div class="relative mt-1">
          <Lock
            class="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="login-password"
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            placeholder="Masukkan passwordmu"
            :aria-invalid="Boolean(errors.password)"
            :aria-describedby="errors.password ? 'login-password-error' : undefined"
            class="w-full rounded-xl border-2 bg-canvas py-2.5 pr-10 pl-10 text-sm font-medium text-ink placeholder:text-ink-muted/70 transition-colors focus:border-forest focus:bg-surface focus:outline-none"
            :class="errors.password ? 'border-coral' : 'border-ink/15'"
            @input="clearFieldError('password')"
          />
          <button
            type="button"
            class="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1 text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-forest"
            :aria-label="showPassword ? 'Sembunyikan password' : 'Lihat password'"
            @click="showPassword = !showPassword"
          >
            <EyeOff v-if="showPassword" class="h-4 w-4" aria-hidden="true" />
            <Eye v-else class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <p
          v-if="errors.password"
          id="login-password-error"
          role="alert"
          class="mt-1 text-xs font-semibold text-coral"
        >
          {{ errors.password }}
        </p>
      </div>

      <!-- Remember Me -->
      <div class="flex items-center justify-between pt-0.5">
        <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-ink-muted">
          <input
            v-model="form.rememberMe"
            type="checkbox"
            class="h-4 w-4 rounded border-ink/30 accent-forest"
          />
          <span>Ingat saya di perangkat ini</span>
        </label>
      </div>

      <!-- Submit Button -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-ink bg-forest px-5 py-3 text-sm font-bold text-lime-brand shadow-[4px_4px_0px_0px_#111814] transition-colors duration-150 hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        <span>{{ isSubmitting ? 'Memproses...' : 'Masuk Sekarang' }}</span>
        <ArrowRight v-if="!isSubmitting" class="h-4 w-4" aria-hidden="true" />
      </button>
    </form>

    <!-- Switch to Register -->
    <p class="mt-5 border-t border-ink/10 pt-4 text-center text-sm text-ink-muted">
      Belum punya akun MyDuit?
      <RouterLink
        to="/register"
        class="font-bold text-forest underline decoration-lime-brand decoration-2 underline-offset-4 hover:text-forest-deep"
      >
        Daftar gratis
      </RouterLink>
    </p>
  </AuthLayout>
</template>
