import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/shop',
      name: 'shop',
      component: () => import('@/view/ShopView.vue')
    },
    {
      path: '/cart',
      name: 'cart-view',
      component: () => import('@/view/CartView.vue')
    },
    {
      path: '/login',
      name: 'login-view',
      component: () => import('@/view/LoginView.vue')
    },
    {
      path: '/profile',
      name: 'profile-view',
      component: () => import('@/view/ProfileView.vue')
    },
    {
      path: '/products/:id',
      name: 'product-detail',
      component: () => import('@/view/ProductDetailView.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],
})

export default router
