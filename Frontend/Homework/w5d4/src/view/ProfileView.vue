<template>
  <div class="max-w-4xl mx-auto p-8">
    <div class="bg-white rounded-lg shadow p-8">
      <div v-if="user.isLoggedIn">
        <h1 class="text-3xl font-bold text-gray-800 mb-2">Profile</h1>
        <p class="text-gray-700 mb-2"><span class="font-semibold">Name:</span> {{ user.userName }}</p>
        <p class="text-gray-700 mb-6"><span class="font-semibold">Email:</span> {{ user.userEmail }}</p>

        <button
          @click="logout"
          class="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-black transition"
        >
          Logout
        </button>
      </div>

      <div v-else class="text-center">
        <h1 class="text-3xl font-bold text-gray-800 mb-3">You are not logged in</h1>
        <p class="text-gray-600 mb-6">Login to view your profile.</p>
        <router-link
          to="/login"
          class="inline-block px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition"
        >
          Go to Login
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { useUserStore } from '@/stores/user'

export default {
  name: 'ProfileView',
  setup() {
    const user = useUserStore()
    return { user }
  },
  methods: {
    logout() {
      this.user.logout()
      this.$router.push('/')
    }
  }
}
</script>
