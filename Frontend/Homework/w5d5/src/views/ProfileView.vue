<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-800 mb-6">User Profile</h1>

    <div class="bg-white shadow rounded-lg p-6">
      <div class="flex items-center gap-6 mb-6">
        <div class="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center">
          <span class="text-2xl text-gray-600">{{ authStore.currentUser?.avatar }}</span>
        </div>
        <div>
          <h2 class="text-xl font-semibold text-gray-800">
            {{ authStore.currentUser?.username }}
          </h2>
          <p class="text-gray-600">
            <span class="font-medium">Username:</span>
            {{ authStore.currentUser?.username }}
          </p>
          <p class="text-gray-600">
            <span class="font-medium">Email:</span> {{ authStore.currentUser?.email }}
          </p>
        </div>
        <div>
          <h2 class="text-gray-600">
            Following: {{ authStore.currentUser?.following.length }}
          </h2>
          <h2 class="text-gray-600">
            Followers: {{ authStore.currentUser?.followers.length }}
          </h2>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { useAuthStore } from "@/stores/auth";
export default {
  name: "ProfileView",
  setup() {
    const authStore = useAuthStore();
    return { authStore };
    // You can add any necessary setup logic here, such as fetching user data
  },
};
</script>
