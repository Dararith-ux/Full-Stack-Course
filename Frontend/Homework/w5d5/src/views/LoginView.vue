<template>
  <div>
    <h1 class="text-3xl font-bold text-center text-blue-600 mt-10">
      Welcome Back! Please Log In
    </h1>

    <div class="max-w-md mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <form @submit.prevent="handleLogin">
        <!-- Username or Email -->
        <div class="mb-4">
          <label class="block text-gray-700 font-medium mb-2" for="login">
            Username or Email
          </label>

          <input v-model="credential.login"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300" type="text"
            id="login" placeholder="Enter your username or email" required />
        </div>

        <!-- Error Message -->
        <p v-if="errorMessage" class="text-red-500 text-sm mb-4">
          {{ errorMessage }}
        </p>

        <button type="submit"
          class="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400"
          :disabled="authStore.isLoading">
          {{ authStore.isLoading ? "Logging in..." : "Login" }}
        </button>
      </form>

      <p class="text-center text-gray-600 mt-4">
        Don't have an account?
        <router-link to="/register" class="text-blue-600 hover:underline">
          Register here
        </router-link>
      </p>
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
      } catch (error) {
        this.errorMessage = "Invalid username or email";
      }
    }
  }
};
</script>