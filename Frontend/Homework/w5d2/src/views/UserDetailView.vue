<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 pt-20 pb-10 px-6">
    <div v-if="user"
      class="max-w-4xl border border-gray-200 dark:border-gray-700 mx-auto bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden">
      <div class="p-4 pb-4">
        <button
          class="inline-flex items-center gap-2 text-teal-500 hover:text-teal-600 font-medium transition cursor-pointer"
          @click="backToUsers">
          ← Back to Users
        </button>
      </div>

      <!-- Cover -->
      <div class="h-44 bg-gradient-to-r from-teal-400 to-cyan-500"></div>

      <!-- Profile Section -->
      <div class="px-8 pb-8">
        <div class="flex flex-col md:flex-row md:items-end md:justify-between -mt-14">
          <!-- Avatar -->
          <div
            class="w-28 h-28 rounded-full border-4 border-white dark:border-gray-900 bg-white flex items-center justify-center text-5xl shadow-lg">
            {{ user.avatar }}
          </div>

          <!-- Button -->
          <button
            class="mt-4 md:mt-0 px-6 py-2 rounded-full bg-teal-500 hover:bg-teal-600 text-white font-semibold transition">
            Follow
          </button>
        </div>

        <!-- User Info -->
        <div class="mt-6">
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
            {{ user.name }}
          </h1>

          <p class="text-teal-500 font-medium mt-1">
            @{{ user.username }}
          </p>

          <p class="text-gray-500 dark:text-gray-400 mt-2">
            {{ user.role }} · {{ user.location }}
          </p>

          <p class="mt-5 text-gray-700 dark:text-gray-300 leading-relaxed">
            {{ user.bio }}
          </p>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-3 gap-4 mt-8 border-t border-gray-200 dark:border-gray-700 pt-6">
          <div class="text-center">
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ user.stats.posts }}
            </p>
            <p class="text-gray-500 text-sm">Posts</p>
          </div>

          <div class="text-center">
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ user.stats.followers }}
            </p>
            <p class="text-gray-500 text-sm">Followers</p>
          </div>

          <div class="text-center">
            <p class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ user.stats.following }}
            </p>
            <p class="text-gray-500 text-sm">Following</p>
          </div>
        </div>

        <div class="mt-10">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activity
          </h2>

          <div class="bg-gray-100 dark:bg-gray-800 rounded-2xl p-5 text-gray-700 dark:text-gray-300">
            {{ user.recentActivity }}
          </div>
        </div>

        <div class="mt-10">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Contact
          </h2>

          <div class="bg-gray-100 dark:bg-gray-800 rounded-2xl p-5 text-gray-700 dark:text-gray-300">
            📧 {{ user.email }}
          </div>
        </div>
      </div>
    </div>

    <div v-else class="max-w-xl mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 text-center">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
        User Not Found
      </h1>

      <p class="text-gray-500 dark:text-gray-400 mt-3">
        The user you are looking for does not exist.
      </p>

      <button
        class="mt-6 px-6 py-2 rounded-full bg-teal-500 hover:bg-teal-600 text-white font-semibold transition cursor-pointer"
        @click="backToUsers">
        Back to Users
      </button>
    </div>
  </div>
</template>

<script>
import users from "@/assets/data.js";

export default {
  name: "UserDetailView",

  data() {
    return {
      user: users.find((u) => u.username === this.$route.params.username),
    };
  },

  methods: {
    backToUsers() {
      this.$router.push("/user");
    },
  },
};
</script>