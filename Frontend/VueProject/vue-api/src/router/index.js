import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../components/Homepage.vue'),
    },
    {
      path: '/postlist',
      name: 'postlist',
      component: () => import('../components/PostList.vue'),
    },
    {
      path: '/moviesearch',
      name: 'moviesearch',
      component: () => import('../components/MovieSearch.vue'),
    },
    {
      path: '/createpost',
      name: 'createpost',
      component: () => import('../components/CreatePost.vue'),
    },
    {
      path: '/counterview',
      name: 'counter',
      component: () => import('../components/CounterView.vue')
    },
    {
      path: '/formview',
      name: 'form',
      component: () => import('../components/FormView.vue')
    },
    {
      path: '/mouseview',
      name: 'mouse',
      component: () => import('../components/MouseView.vue')
    }


  ],
})

export default router
