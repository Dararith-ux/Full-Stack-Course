import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: "/",
      redirect: "/social-hub"
    },

    {
      path: "/register",
      name: "Register",
      component: () => import("../views/RegistrationView.vue")
    },

    {
      path: "/login",
      name: "Login",
      component: () => import("../views/LoginView.vue")
    },

    {
      path: "/social-hub",
      name: "SocialHub",
      component: () => import("../layouts/DashboardLayout.vue"),
      meta: {
        requiresAuth: true
      },
      children: [
        {
          path: "feed",
          name: "FeedHome",
          component: () => import("../views/FeedView.vue")
        },
        {
          path: "connections",
          name: "Connections",
          component: () => import("../views/ConnectionListView.vue")
        },
        {
          path: "notifications",
          name: "Notifications",
          component: () => import("../views/FeedView.vue")
        },
        {
          path: "profile",
          name: "Profile",
          component: () => import("../views/ProfileView.vue")
        }
      ]
    }
  ]
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  const requiresAuth = to.matched.some(
    (record) => record.meta.requiresAuth
  );

  if (requiresAuth && !authStore.isLoggedIn) {
    next("/login");
  } else {
    next();
  }
});

export default router;
