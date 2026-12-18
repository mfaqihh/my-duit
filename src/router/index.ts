import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '@/pages/LandingPage.vue'
import { useAuthStore } from '@/stores/authStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: LandingPage,
      meta: {
        title: 'MyDuit — Atur Duit Tanpa Ribet, Masa Depan Lebih Tenang',
      },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/pages/LoginPage.vue'),
      meta: {
        title: 'Masuk — MyDuit',
      },
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/pages/RegisterPage.vue'),
      meta: {
        title: 'Daftar Akun — MyDuit',
      },
    },
    {
      path: '/dashboard',
      component: () => import('@/components/layout/DashboardLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'dashboard-overview',
          component: () => import('@/pages/dashboard/DashboardOverviewPage.vue'),
          meta: {
            title: 'Dashboard — MyDuit',
          },
        },
        {
          path: 'transactions',
          name: 'dashboard-transactions',
          component: () => import('@/pages/dashboard/TransactionsPage.vue'),
          meta: {
            title: 'Transaksi — MyDuit',
          },
        },
        {
          path: 'budgets',
          name: 'dashboard-budgets',
          component: () => import('@/pages/dashboard/BudgetsPage.vue'),
          meta: {
            title: 'Budget Bulanan — MyDuit',
          },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

router.beforeEach((to) => {
  const authStore = useAuthStore()
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'login' }
  }
  return true
})

router.afterEach((to) => {
  const title = to.meta.title
  if (typeof title === 'string') {
    document.title = title
  }
})

export default router
