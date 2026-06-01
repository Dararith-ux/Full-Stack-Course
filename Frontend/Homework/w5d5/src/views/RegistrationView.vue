<template>
  <div class="min-h-screen bg-[linear-gradient(145deg,#f8fafc_0%,#ede9fe_45%,#dbeafe_100%)] px-4 py-16">
    <div class="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.05fr_0.95fr]">
      <section class="flex flex-col justify-center">
        <p class="text-sm font-semibold uppercase tracking-[0.24em] text-indigo-700">
          Build Your Network
        </p>
        <h1 class="mt-4 text-5xl font-semibold leading-tight text-slate-900">
          Create your account and start posting.
        </h1>
        <p class="mt-5 max-w-xl text-base leading-7 text-slate-600">
          Registration persists users to local storage so your login, profiles, follows, and posts survive refreshes.
        </p>
      </section>

      <div class="rounded-[32px] border border-white/70 bg-white/90 p-8 shadow-xl shadow-indigo-100 backdrop-blur">
        <form @submit.prevent="handleRegister">
          <div class="mb-4">
            <label class="mb-2 block font-medium text-slate-700" for="name">
              Name
            </label>
            <input
              id="name"
              v-model="userData.name"
              class="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring focus:border-indigo-300"
              type="text"
              placeholder="Enter your name"
              required
            />
          </div>

          <div class="mb-4">
            <label class="mb-2 block font-medium text-slate-700" for="username">
              Username
            </label>
            <input
              id="username"
              v-model="userData.username"
              class="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring focus:border-indigo-300"
              type="text"
              placeholder="Enter your username"
            />
          </div>

          <div class="mb-4">
            <label class="mb-2 block font-medium text-slate-700" for="email">
              Email
            </label>
            <input
              id="email"
              v-model="userData.email"
              class="w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring focus:border-indigo-300"
              type="email"
              placeholder="Enter your email"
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
            {{ authStore.isLoading ? "Creating account..." : "Register" }}
          </button>
        </form>

        <p class="mt-5 text-center text-slate-600">
          Already have an account?
          <router-link to="/login" class="text-indigo-700 hover:underline">
            Log in
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from "@/stores/auth";

export default {
  name: "RegistrationView",
  setup() {
    const authStore = useAuthStore();
    return { authStore };
  },
  data() {
    return {
      userData: {
        name: "",
        username: "",
        email: ""
      },
      errorMessage: ""
    };
  },
  methods: {
    async handleRegister() {
      try {
        this.errorMessage = "";
        await this.authStore.register(this.userData);
        this.$router.push("/social-hub/feed");
      } catch (error) {
        this.errorMessage = error.message;
      }
    }
  }
};
</script>
