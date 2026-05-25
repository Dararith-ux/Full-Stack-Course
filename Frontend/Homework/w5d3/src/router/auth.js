import { createRouter, createWebHistory } from 'vue-router'

const authRouter = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
        path: '/register',
        name: 'register',
        component: () => import('../auth/RegisterView.vue'),
    },
    {
        path: '/login',
        name: 'login',
        component: () => import('../auth/LoginView.vue'),
    }
  ],
})

export default authRouter
