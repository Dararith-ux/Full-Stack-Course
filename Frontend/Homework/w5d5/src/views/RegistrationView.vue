<template>
  <div>
    <h1 class="text-3xl font-bold text-center text-blue-600 mt-10">
      Create Your Account
    </h1>

    <div class="max-w-md mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <form @submit.prevent="handleRegister">
        <!-- Name -->
        <div class="mb-4">
          <label class="block text-gray-700 font-medium mb-2" for="name">
            Name
          </label>
          <input
            v-model="userData.name"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
            type="text"
            id="name"
            placeholder="Enter your name"
            required
          />
        </div>

        <!-- Username -->
        <div class="mb-4">
          <label class="block text-gray-700 font-medium mb-2" for="username">
            Username
          </label>
          <input
            v-model="userData.username"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
            type="text"
            id="username"
            placeholder="Enter your username"
          />
        </div>

        <!-- Email -->
        <div class="mb-4">
          <label class="block text-gray-700 font-medium mb-2" for="email">
            Email
          </label>
          <input
            v-model="userData.email"
            class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300"
            type="email"
            id="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400"
          :disabled="authStore.isLoading"
        >
          {{ authStore.isLoading ? "Creating account..." : "Register" }}
        </button>
      </form>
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
      }
    };
  },

  methods: {
    async handleRegister() {
      await this.authStore.register(this.userData);
      this.$router.push("/dashboard");
    }
  }
};
</script>