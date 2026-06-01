import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: "/social-hub/feed"
    },
    {
      path: "/register",
      name: "Register",
      component: () => import("../views/RegistrationView.vue"),
      meta: {
        title: "Register",
        guestOnly: true
      }
    },
    {
      path: "/login",
      name: "Login",
      component: () => import("../views/LoginView.vue"),
      meta: {
        title: "Login",
        guestOnly: true
      }
    },
    {
      path: "/social-hub",
      name: "SocialHub",
      component: () => import("../layouts/DashboardLayout.vue"),
      meta: {
        requiresAuth: true,
        title: "SocialHub"
      },
      children: [
        {
          path: "",
          redirect: "/social-hub/feed"
        },
        {
          path: "feed",
          name: "FeedHome",
          component: () => import("../views/FeedView.vue"),
          meta: {
            title: "Feed",
            heading: "Home Feed"
          }
        },
        {
          path: "explore",
          name: "Explore",
          component: () => import("../views/ExploreView.vue"),
          meta: {
            title: "Explore",
            heading: "Explore Users And Posts"
          }
        },
        {
          path: "connections",
          name: "Connections",
          component: () => import("../views/ConnectionListView.vue"),
          meta: {
            title: "Connections",
            heading: "Manage Connections"
          }
        },
        {
          path: "notifications",
          name: "Notifications",
          component: () => import("../views/NotificationsView.vue"),
          meta: {
            title: "Notifications",
            heading: "Activity Notifications"
          }
        },
        {
          path: "profile",
          name: "Profile",
          component: () => import("../views/ProfileView.vue"),
          meta: {
            title: "Profile",
            heading: "Your Profile"
          }
        },
        {
          path: "users/:username",
          name: "UserProfile",
          component: () => import("../views/ProfileView.vue"),
          meta: {
            title: "User Profile",
            heading: "Profile"
          }
        },
        {
          path: "posts/:id",
          name: "PostDetail",
          component: () => import("../views/PostDetailView.vue"),
          meta: {
            title: "Post Detail",
            heading: "Post Detail"
          }
        },
        {
          path: "create-new-post",
          name: "CreateNewPostForm",
          component: () => import("../components/CreatePostForm.vue"),
          meta: {
            title: "Create Post",
            heading: "Create A New Post"
          }
        }
      ]
    }
  ]
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
  const guestOnly = to.matched.some((record) => record.meta.guestOnly);

  if (requiresAuth && !authStore.isLoggedIn) {
    next("/login");
    return;
  }

  if (guestOnly && authStore.isLoggedIn) {
    next("/social-hub/feed");
    return;
  }

  next();
});

router.afterEach((to) => {
  document.title = `${to.meta?.title || "SocialHub"} | SocialHub`;
});

export default router;
