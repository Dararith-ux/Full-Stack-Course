<template>
  <div class="min-h-screen bg-[linear-gradient(135deg,#f8fafc_0%,#e0f2fe_55%,#fef3c7_100%)] px-4 py-16">
    <div class="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <section class="flex flex-col justify-center">
        <p class="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">
          SocialHub
        </p>
        <h1 class="mt-4 text-5xl font-semibold leading-tight text-slate-900">
          Sign in to your Week 5 social platform.
        </h1>
        <p class="mt-5 max-w-xl text-base leading-7 text-slate-600">
          Your app now supports nested routes, persisted auth, searchable content, profile pages, and activity notifications.
        </p>
      </section>

      <div class="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-xl shadow-sky-100 backdrop-blur">
        <form @submit.prevent="handleLogin">
          <div class="mb-4">
            <label class="mb-2 block font-medium text-slate-700" for="login">
              Username or Email
            </label>

            <input
              id="login"
              v-model="credential.login"
              class="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring focus:border-sky-300"
              type="text"
              placeholder="Enter your username or email"
              required
            />
          </div>

          <p v-if="errorMessage" class="mb-4 text-sm text-rose-500">
            {{ errorMessage }}
          </p>

          <button
            type="submit"
            class="w-full rounded-full bg-slate-900 py-3 font-medium text-white transition hover:bg-slate-700 disabled:bg-slate-400"
            :disabled="authStore.isLoading"
          >
            {{ authStore.isLoading ? "Logging in..." : "Login" }}
          </button>
        </form>

        <p class="mt-5 text-center text-slate-600">
          Don't have an account?
          <router-link to="/register" class="text-sky-700 hover:underline">
            Register here
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";

export default {
  name: "LoginView",
  setup() {
    const authStore = useAuthStore();
    return { authStore };
  },
  data() {
    return {
      credential: {
        login: ""
      },
      errorMessage: ""
    };
  },
  methods: {
    async handleLogin() {
      try {
        this.errorMessage = "";
        await this.authStore.login(this.credential.login);
        this.$router.push("/social-hub/feed");
      } catch {
        this.errorMessage = "Invalid username or email";
      }
    }
  }
};
</script>
