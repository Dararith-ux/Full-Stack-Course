import { createRouter, createWebHistory } from 'vue-router'
import DashboardLayout from '../layouts/DashboardLayout.vue'
import { getStoredUser, isAuthenticated } from '../lib/auth'

const routes = [
  {
    path: '/',
    redirect: '/dashboard',
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue'),
    meta: {
      title: 'Login',
      guestOnly: true,
    },
  },
  {
    path: '/unauthorized',
    name: 'unauthorized',
    component: () => import('../views/UnauthorizedView.vue'),
    meta: {
      title: 'Unauthorized',
    },
  },
  {
    path: '/dashboard',
    component: DashboardLayout,
    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: '',
        redirect: { name: 'dashboard-home' },
      },
      {
        path: 'home',
        name: 'dashboard-home',
        component: () => import('../views/dashboard/DashboardHome.vue'),
        meta: {
          title: 'Dashboard',
        },
      },
      {
        path: 'courses',
        name: 'courses',
        component: () => import('../views/dashboard/CoursesView.vue'),
        meta: {
          title: 'Courses',
        },
      },
      {
        path: 'courses/:id',
        name: 'course-detail',
        component: () => import('../views/dashboard/CourseDetailView.vue'),
        meta: {
          title: 'Course Detail',
        },
      },
      {
        path: 'my-learning',
        name: 'my-learning',
        component: () => import('../views/dashboard/MyLearningView.vue'),
        meta: {
          title: 'My Learning',
          allowedRoles: ['student'],
        },
      },
      {
        path: 'teach',
        name: 'teach',
        component: () => import('../views/dashboard/TeachView.vue'),
        meta: {
          title: 'Teach',
          allowedRoles: ['instructor', 'admin'],
        },
      },
      {
        path: 'analytics',
        name: 'analytics',
        component: () => import('../views/dashboard/AnalyticsView.vue'),
        meta: {
          title: 'Analytics',
          allowedRoles: ['instructor', 'admin'],
        },
      },
      {
        path: 'users',
        name: 'users',
        component: () => import('../views/dashboard/UsersView.vue'),
        meta: {
          title: 'User Management',
          allowedRoles: ['admin'],
        },
      },
      {
        path: 'profile',
        name: 'profile',
        component: () => import('../views/dashboard/ProfileView.vue'),
        meta: {
          title: 'Profile',
        },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: {
      title: 'Not Found',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} - E-Learning Platform` : 'E-Learning Platform'

  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  const user = getStoredUser()

  if (requiresAuth && !isAuthenticated()) {
    return {
      name: 'login',
      query: { redirect: to.fullPath },
    }
  }

  if (to.meta.guestOnly && isAuthenticated()) {
    return { name: 'dashboard-home' }
  }

  const allowedRoles = to.meta.allowedRoles
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return { name: 'unauthorized' }
  }

  return true
})

export default router
