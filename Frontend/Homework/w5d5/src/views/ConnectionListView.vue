<template>
  <div class="space-y-6">
    <div class="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <h1 class="text-3xl font-semibold text-slate-900">Connections</h1>
      <p class="mt-2 text-sm text-slate-500">
        Follow other users and manage your network.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <UserCard
        v-for="user in allUsersExcludeCurrentUser"
        :key="user.id"
        :user="user"
        :is-following="isFollowing(user.id)"
        @toggle-follow="handleFollow"
      />
    </div>
  </div>
</template>

<script>
import { useUserStore } from "../stores/user";
import { useAuthStore } from "@/stores/auth";
import UserCard from "@/components/UserCard.vue";

export default {
  name: "ConnectionListView",
  components: {
    UserCard
  },
  setup() {
    const userStore = useUserStore();
    const authStore = useAuthStore();
    userStore.loadUsers();
    return { userStore, authStore };
  },
  computed: {
    allUsersExcludeCurrentUser() {
      return this.userStore.users.filter(
        (user) => user.id !== this.authStore.currentUser?.id
      );
    }
  },
  methods: {
    isFollowing(userId) {
      return this.authStore.currentUser?.following?.includes(userId) || false;
    },
    handleFollow(userId) {
      if (!this.authStore.currentUser) {
        return;
      }

      if (this.isFollowing(userId)) {
        this.userStore.unfollowUser(userId);
      } else {
        this.userStore.followUser(userId);
      }
    }
  }
};
</script>
