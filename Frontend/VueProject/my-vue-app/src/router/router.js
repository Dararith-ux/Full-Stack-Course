import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../view/bannercomponent.vue'
import ShopView from '../view/ShopView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../view/aboutcomponent.vue')
    },
    {
      path: '/blog',
      name: 'blog',
      component: () => import('../view/BlogView.vue')
    },
    {
      path: '/blog/:slug',
      name: 'blog-post',
      component: () => import('../view/BlogPostView.vue')
    },
    {
      path: '/shop',
      name: 'shop-view',
      component: ShopView,
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../view/LoginView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/dashboard',
      component: () => import('../layout/DashboardLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: '/dashboard/overview'
        },
        {
          path: 'overview',
          name: 'dashboard-overview',
          component: () => import('../view/dashboard/OverviewView.vue'),
          meta: { title: 'Dashboard - Overview' }
        },
        {
          path: 'users',
          name: 'dashboard-users',
          component: () => import('../view/dashboard/UsersView.vue'),
          meta: { title: 'Dashboard - Users', requiresAdmin: true }
        },
        {
          path: 'products',
          name: 'dashboard-products',
          component: () => ShopView,
          meta: { title: 'Dashboard - Products' }
        },
        // {
        //   path: 'settings',
        //   name: 'dashboard-settings',
        //   component: () => import('../views/dashboard/SettingsView.vue'),
        //   meta: { title: 'Dashboard - Settings' }
        // }
      ]
    },

  ]
})

export default router