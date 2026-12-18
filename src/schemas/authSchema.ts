import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email wajib diisi.')
    .email('Format email belum valid.'),
  password: z
    .string()
    .min(6, 'Password minimal 6 karakter.'),
  rememberMe: z.boolean().default(false),
})

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Nama lengkap minimal 2 karakter.')
      .max(60, 'Nama maksimal 60 karakter.'),
    email: z
      .string()
      .trim()
      .min(1, 'Email wajib diisi.')
      .email('Format email belum valid.'),
    password: z
      .string()
      .min(8, 'Password minimal 8 karakter.')
      .regex(/[A-Z]/, 'Password harus mengandung minimal 1 huruf besar.')
      .regex(/[0-9]/, 'Password harus mengandung minimal 1 angka.'),
    confirmPassword: z.string().min(1, 'Konfirmasi password wajib diisi.'),
    agreeTerms: z.boolean().refine((val) => val === true, {
      message: 'Kamu perlu menyetujui syarat & ketentuan untuk mendaftar.',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Konfirmasi password tidak cocok.',
  })

export type LoginFormValues = z.infer<typeof loginSchema>
export type RegisterFormValues = z.infer<typeof registerSchema>
