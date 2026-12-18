import type {
  BudgetPocketItem,
  FaqItem,
  MonthlyEvaluationData,
  PreviewTab,
  ReceiptItem,
  WorkflowStep,
} from '@/types/landing'

export const PREVIEW_TABS: PreviewTab[] = [
  { id: 'budget', label: 'Budget Bulanan', shortLabel: 'Budget' },
  { id: 'scan', label: 'Scan Struk', shortLabel: 'Scan Foto' },
  { id: 'ai', label: 'AI Planner', shortLabel: 'AI Plan' },
  { id: 'review', label: 'Evaluasi Bulan', shortLabel: 'Evaluasi' },
]

export const DEMO_BUDGET_POCKETS: BudgetPocketItem[] = [
  {
    id: 'makan',
    name: 'Makan & Ngopi',
    spent: 920_000,
    limit: 1_400_000,
    accentClass: 'bg-forest',
    statusLabel: 'Aman · 66%',
  },
  {
    id: 'kos',
    name: 'Kos & Tagihan',
    spent: 1_650_000,
    limit: 1_700_000,
    accentClass: 'bg-sky-accent',
    statusLabel: 'Terbayar · 97%',
  },
  {
    id: 'nongkrong',
    name: 'Self-Reward & Hiburan',
    spent: 540_000,
    limit: 600_000,
    accentClass: 'bg-coral',
    statusLabel: 'Hati-hati · 90%',
  },
  {
    id: 'tabungan',
    name: 'Dana Darurat',
    spent: 1_100_000,
    limit: 1_100_000,
    accentClass: 'bg-lime-brand',
    statusLabel: 'Tercapai · 100%',
  },
]

export const DEMO_RECEIPT_ITEMS: ReceiptItem[] = [
  { name: 'Iced Aren Latte (L)', qty: 1, price: 28_000 },
  { name: 'Butter Croissant', qty: 1, price: 24_000 },
  { name: 'Pajak PB1 (10%)', qty: 1, price: 5_200 },
]

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Bagi Pos Budget dalam 60 Detik',
    description:
      'Masukkan pemasukan bulanan — baik gaji, uang saku, atau hasil freelance. MyDuit bantu pecah otomatis ke pos kebutuhan, hiburan, dan tabungan.',
    highlight: 'Template 50/30/20 & Custom',
  },
  {
    number: '02',
    title: 'Catat Instan atau Cukup Foto Struk',
    description:
      'Malas mengetik habis jajan atau belanja? Unggah foto struk atau tangkapan layar transfer, nominal dan kategorinya langsung tercatat otomatis.',
    highlight: 'AI OCR < 3 Detik',
  },
  {
    number: '03',
    title: 'Dapat Evaluasi & Strategi AI Tiap Bulan',
    description:
      'Di akhir bulan, kamu terima rapor kesehatan finansial yang gampang dibaca plus saran konkret dari AI supaya bulan depan makin cuan dan anti boncos.',
    highlight: 'Rapor Akhir Bulan Otomatis',
  },
]

export const MONTHLY_EVALUATIONS: MonthlyEvaluationData[] = [
  {
    id: 'nov',
    monthLabel: 'November 2026',
    healthScore: 86,
    scoreBadge: 'Keuangan Sehat 🔥',
    totalIncome: 6_500_000,
    totalExpense: 4_280_000,
    savedAmount: 2_220_000,
    savingsRate: 34,
    topLeakCategory: 'Pesan Antar Makanan',
    topLeakAmount: 685_000,
    aiTip:
      'Kamu berhasil menabung 34% dari pemasukan! Kalau frekuensi pesan antar dikurangi 2x seminggu, target Dana Darurat Rp 15 jt bisa tembus 2 bulan lebih cepat.',
    breakdown: [
      { label: 'Kebutuhan Pokok', percentage: 46, colorClass: 'bg-lime-brand' },
      { label: 'Tabungan & Investasi', percentage: 34, colorClass: 'bg-emerald-400' },
      { label: 'Lifestyle & Jajan', percentage: 20, colorClass: 'bg-coral' },
    ],
  },
  {
    id: 'okt',
    monthLabel: 'Oktober 2026',
    healthScore: 74,
    scoreBadge: 'Perlu Sedikit Rem ⚡',
    totalIncome: 6_200_000,
    totalExpense: 4_890_000,
    savedAmount: 1_310_000,
    savingsRate: 21,
    topLeakCategory: 'Ngopi & Hangout Weekend',
    topLeakAmount: 940_000,
    aiTip:
      'Pengeluaran akhir pekan naik 28% dibanding September. Coba aktifkan batas mingguan Rp 200.000 di pos Self-Reward agar saldo akhir bulan tetap aman.',
    breakdown: [
      { label: 'Kebutuhan Pokok', percentage: 50, colorClass: 'bg-lime-brand' },
      { label: 'Tabungan & Investasi', percentage: 21, colorClass: 'bg-emerald-400' },
      { label: 'Lifestyle & Jajan', percentage: 29, colorClass: 'bg-coral' },
    ],
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who',
    question: 'Apakah MyDuit cuma buat Gen Z atau bisa dipakai semua umur?',
    answer:
      'MyDuit dirancang dengan bahasa yang santai, visual yang bersih, dan alur yang anti-ribet ala Gen Z — tetapi justru karena kesederhanaannya, siapa pun (mahasiswa, pekerja kantoran, freelancer, sampai keluarga muda) bisa langsung paham tanpa perlu mengerti istilah akuntansi yang rumit.',
  },
  {
    id: 'scan',
    question: 'Bagaimana cara kerja catat pengeluaran lewat upload foto?',
    answer:
      'Cukup foto struk belanja, nota kafe, atau upload screenshot bukti transfer QRIS/e-wallet. AI MyDuit akan membaca nama merchant, daftar item, total nominal, serta menyarankan kategori pengeluaran secara otomatis. Kamu tinggal cek sekilas dan klik simpan.',
  },
  {
    id: 'ai-planner',
    question: 'Apa bedanya AI Financial Planner di MyDuit dengan kalkulator biasa?',
    answer:
      'Kalkulator biasa cuma menghitung angka statis. AI Planner di MyDuit membaca pola pemasukan, kebiasaan pengeluaran, dan target finansialmu (misalnya beli laptop, dana darurat, atau liburan), lalu menyusun rencana budget bulanan yang realistis tanpa membuatmu merasa tersiksa.',
  },
  {
    id: 'evaluation',
    question: 'Apa saja yang didapat dari fitur Evaluasi Keuangan Akhir Bulan?',
    answer:
      'Setiap akhir bulan, MyDuit merangkum kondisi keuanganmu dalam tampilan visual mirip "Money Wrapped": skor kesehatan finansial, rasio tabungan, kategori paling boros, perbandingan dengan bulan lalu, dan 3 langkah perbaikan praktis untuk bulan berikutnya.',
  },
  {
    id: 'privacy',
    question: 'Apakah data keuangan dan foto struk saya aman?',
    answer:
      'Keamanan privasi adalah prioritas utama. Semua catatan transaksi terenkripsi, foto struk hanya diproses untuk ekstraksi nominal transaksi, dan kamu memiliki kendali penuh untuk mengekspor atau menghapus datamu kapan saja.',
  },
]

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}
