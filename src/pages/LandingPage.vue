<script setup lang="ts">
import CtaSection from '@/components/landing/CtaSection.vue'
import FaqSection from '@/components/landing/FaqSection.vue'
import FeaturesBentoSection from '@/components/landing/FeaturesBentoSection.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import HowItWorksSection from '@/components/landing/HowItWorksSection.vue'
import MonthlyReviewShowcase from '@/components/landing/MonthlyReviewShowcase.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppNavbar from '@/components/layout/AppNavbar.vue'
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:border-2 focus:border-ink focus:bg-lime-brand focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-ink"
    >
      Lewati ke konten utama
    </a>

    <AppNavbar />

    <main id="main-content">
      <HeroSection />
      <FeaturesBentoSection />
      <HowItWorksSection />
      <MonthlyReviewShowcase />
      <FaqSection />
      <CtaSection />
    </main>

    <AppFooter />
  </div>
</template>
