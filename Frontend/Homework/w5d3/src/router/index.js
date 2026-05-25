import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('../auth/LoginView.vue'),
      meta: {
        guestOnly: true,
        showFooter: false,
        showNav: false,
      },
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../auth/RegisterView.vue'),
      meta: {
        guestOnly: true,
        showFooter: false,
        showNav: false,
      },
    },
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
      meta: {
        requiresAuth: true,
        showFooter: true,
        showNav: true,
      },
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      redirect: '/dashboard/',
      children: [
        {
          path: '',
          name: 'dashboard-overview',
          component: () => import('../views/OverviewView.vue'),
        },
      ],
      meta: {
        requiresAuth: true,
        showFooter: false,
        showNav: true,
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: {
        showFooter: true,
        showNav: true,
      },
    },
  ],
})

router.beforeEach((to) => {
  const isAuthenticated = !!localStorage.getItem('currentUser')

  if (to.meta.requiresAuth && !isAuthenticated) {
    return { name: 'login' }
  }

  if (to.meta.guestOnly && isAuthenticated) {
    return { name: 'home' }
  }

  return true
})

export default router
