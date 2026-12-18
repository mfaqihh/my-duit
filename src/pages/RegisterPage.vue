<script setup lang="ts">
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
} from 'lucide-vue-next'
import { computed, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import AuthLayout from '@/components/auth/AuthLayout.vue'
import { registerSchema, type RegisterFormValues } from '@/schemas/authSchema'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive<RegisterFormValues>({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false,
})

const errors = reactive<Partial<Record<keyof RegisterFormValues, string>>>({})
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const isSubmitting = ref(false)

const passwordChecks = computed(() => [
  { label: '8+ karakter', passed: form.password.length >= 8 },
  { label: 'Huruf besar', passed: /[A-Z]/.test(form.password) },
  { label: 'Angka', passed: /[0-9]/.test(form.password) },
])

function clearFieldError(field: keyof RegisterFormValues) {
  errors[field] = undefined
}

async function handleRegister() {
  errors.fullName = undefined
  errors.email = undefined
  errors.password = undefined
  errors.confirmPassword = undefined
  errors.agreeTerms = undefined

  const parsed = registerSchema.safeParse(form)
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof RegisterFormValues | undefined
      if (key && !errors[key]) {
        errors[key] = issue.message
      }
    }
    return
  }

  isSubmitting.value = true
  await new Promise((resolve) => setTimeout(resolve, 250))
  authStore.login(parsed.data.email, parsed.data.fullName)
  isSubmitting.value = false
  await router.push('/dashboard')
}
</script>

<template>
  <AuthLayout
    side-title="Bikin akun dalam 1 menit, mulai rapikan duitmu hari ini."
    side-description="Nikmati budgeting bulanan, scan struk pakai foto, AI Planner, hingga rapor evaluasi akhir bulan dalam satu aplikasi yang ringan."
  >
    <div>
      <h1 class="text-2xl font-extrabold tracking-tight text-ink sm:text-[1.75rem]">
        Daftar ke MyDuit
      </h1>
      <p class="mt-1 text-sm text-ink-muted">
        Isi data singkat di bawah untuk mulai mengatur keuanganmu.
      </p>
    </div>

    <form class="mt-4 space-y-3" novalidate @submit.prevent="handleRegister">
      <!-- Full Name -->
      <div>
        <label for="reg-name" class="block text-xs font-bold text-ink">
          Nama Lengkap
        </label>
        <div class="relative mt-1">
          <User
            class="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="reg-name"
            v-model="form.fullName"
            type="text"
            autocomplete="name"
            placeholder="Contoh: Raka Pratama"
            :aria-invalid="Boolean(errors.fullName)"
            :aria-describedby="errors.fullName ? 'reg-name-error' : undefined"
            class="w-full rounded-xl border-2 bg-canvas py-2.5 pr-4 pl-10 text-sm font-medium text-ink placeholder:text-ink-muted/70 transition-colors focus:border-forest focus:bg-surface focus:outline-none"
            :class="errors.fullName ? 'border-coral' : 'border-ink/15'"
            @input="clearFieldError('fullName')"
          />
        </div>
        <p
          v-if="errors.fullName"
          id="reg-name-error"
          role="alert"
          class="mt-1 text-xs font-semibold text-coral"
        >
          {{ errors.fullName }}
        </p>
      </div>

      <!-- Email -->
      <div>
        <label for="reg-email" class="block text-xs font-bold text-ink">
          Alamat Email
        </label>
        <div class="relative mt-1">
          <Mail
            class="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="reg-email"
            v-model="form.email"
            type="email"
            autocomplete="email"
            placeholder="nama@email.com"
            :aria-invalid="Boolean(errors.email)"
            :aria-describedby="errors.email ? 'reg-email-error' : undefined"
            class="w-full rounded-xl border-2 bg-canvas py-2.5 pr-4 pl-10 text-sm font-medium text-ink placeholder:text-ink-muted/70 transition-colors focus:border-forest focus:bg-surface focus:outline-none"
            :class="errors.email ? 'border-coral' : 'border-ink/15'"
            @input="clearFieldError('email')"
          />
        </div>
        <p
          v-if="errors.email"
          id="reg-email-error"
          role="alert"
          class="mt-1 text-xs font-semibold text-coral"
        >
          {{ errors.email }}
        </p>
      </div>

      <!-- Password & Confirm Password (2 Columns for Compact No-Scroll UX) -->
      <div class="grid gap-3 sm:grid-cols-2">
        <div>
          <label for="reg-password" class="block text-xs font-bold text-ink">
            Password
          </label>
          <div class="relative mt-1">
            <Lock
              class="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="reg-password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="new-password"
              placeholder="Min. 8 karakter"
              :aria-invalid="Boolean(errors.password)"
              :aria-describedby="errors.password ? 'reg-password-error' : undefined"
              class="w-full rounded-xl border-2 bg-canvas py-2.5 pr-9 pl-9 text-sm font-medium text-ink placeholder:text-ink-muted/70 transition-colors focus:border-forest focus:bg-surface focus:outline-none"
              :class="errors.password ? 'border-coral' : 'border-ink/15'"
              @input="clearFieldError('password')"
            />
            <button
              type="button"
              class="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-lg p-1 text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-forest"
              :aria-label="showPassword ? 'Sembunyikan password' : 'Lihat password'"
              @click="showPassword = !showPassword"
            >
              <EyeOff v-if="showPassword" class="h-4 w-4" aria-hidden="true" />
              <Eye v-else class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p
            v-if="errors.password"
            id="reg-password-error"
            role="alert"
            class="mt-1 text-xs font-semibold text-coral"
          >
            {{ errors.password }}
          </p>
        </div>

        <div>
          <label for="reg-confirm-password" class="block text-xs font-bold text-ink">
            Konfirmasi Password
          </label>
          <div class="relative mt-1">
            <Lock
              class="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="reg-confirm-password"
              v-model="form.confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              autocomplete="new-password"
              placeholder="Ulangi password"
              :aria-invalid="Boolean(errors.confirmPassword)"
              :aria-describedby="
                errors.confirmPassword ? 'reg-confirm-error' : undefined
              "
              class="w-full rounded-xl border-2 bg-canvas py-2.5 pr-9 pl-9 text-sm font-medium text-ink placeholder:text-ink-muted/70 transition-colors focus:border-forest focus:bg-surface focus:outline-none"
              :class="errors.confirmPassword ? 'border-coral' : 'border-ink/15'"
              @input="clearFieldError('confirmPassword')"
            />
            <button
              type="button"
              class="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-lg p-1 text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-forest"
              :aria-label="
                showConfirmPassword
                  ? 'Sembunyikan konfirmasi password'
                  : 'Lihat konfirmasi password'
              "
              @click="showConfirmPassword = !showConfirmPassword"
            >
              <EyeOff
                v-if="showConfirmPassword"
                class="h-4 w-4"
                aria-hidden="true"
              />
              <Eye v-else class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p
            v-if="errors.confirmPassword"
            id="reg-confirm-error"
            role="alert"
            class="mt-1 text-xs font-semibold text-coral"
          >
            {{ errors.confirmPassword }}
          </p>
        </div>
      </div>

      <!-- Compact Inline Password Requirements -->
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
        <span
          v-for="check in passwordChecks"
          :key="check.label"
          class="inline-flex items-center gap-1 font-medium transition-colors"
          :class="check.passed ? 'text-forest' : 'text-ink-muted'"
        >
          <Check
            class="h-3 w-3"
            :class="check.passed ? 'text-emerald-600' : 'text-ink/25'"
            aria-hidden="true"
          />
          <span>{{ check.label }}</span>
        </span>
      </div>

      <!-- Terms Checkbox -->
      <div class="pt-0.5">
        <label
          class="inline-flex cursor-pointer items-start gap-2 text-xs leading-snug text-ink-muted"
        >
          <input
            v-model="form.agreeTerms"
            type="checkbox"
            class="mt-0.5 h-4 w-4 shrink-0 rounded border-ink/30 accent-forest"
            @change="clearFieldError('agreeTerms')"
          />
          <span>
            Saya menyetujui
            <strong class="text-ink">Syarat &amp; Ketentuan</strong> serta
            <strong class="text-ink">Kebijakan Privasi</strong> MyDuit.
          </span>
        </label>
        <p
          v-if="errors.agreeTerms"
          role="alert"
          class="mt-1 text-xs font-semibold text-coral"
        >
          {{ errors.agreeTerms }}
        </p>
      </div>

      <!-- Submit Button -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-ink bg-forest px-5 py-3 text-sm font-bold text-lime-brand shadow-[4px_4px_0px_0px_#111814] transition-colors duration-150 hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        <span>{{ isSubmitting ? 'Membuat Akun...' : 'Buat Akun Gratis' }}</span>
        <ArrowRight v-if="!isSubmitting" class="h-4 w-4" aria-hidden="true" />
      </button>
    </form>

    <!-- Switch to Login -->
    <p class="mt-4 border-t border-ink/10 pt-3.5 text-center text-sm text-ink-muted">
      Sudah punya akun MyDuit?
      <RouterLink
        to="/login"
        class="font-bold text-forest underline decoration-lime-brand decoration-2 underline-offset-4 hover:text-forest-deep"
      >
        Masuk di sini
      </RouterLink>
    </p>
  </AuthLayout>
</template>
