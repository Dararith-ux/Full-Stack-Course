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
      path: '/products',
      name: 'products-view',
      component: () => import('../view/ProductsView.vue')
    },
    
  ]
})

export default router