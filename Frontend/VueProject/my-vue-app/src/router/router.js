import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../view/bannercomponent.vue'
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
    }
  ]
})

export default router