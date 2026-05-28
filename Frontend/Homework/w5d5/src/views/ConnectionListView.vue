<template>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div v-for="user in allUsersExcludeCurrentUser" :key="user.id"
            class=" bg-white rounded-xl shadow-md p-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                    <span class="text-lg text-gray-600 text-center">R</span>
                </div>
                <div>
                    <h3 class="font-semibold text-gray-800">{{ user.username }}</h3>
                    <p class="text-sm text-gray-500">@{{ user.username }}</p>
                </div>
            </div>
            <button @click="handleFollow(user.id)" class="text-white px-4 py-2 rounded-lg font-medium transition"
                :class="isFollowing(user.id)
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-blue-600 hover:bg-blue-700'">
                {{ isFollowing(user.id) ? 'Unfollow' : 'Follow' }}
            </button>
        </div>

    </div>

</template>

<script>
import { useUserStore } from "../stores/user";
import { useAuthStore } from "@/stores/auth";
export default {
    name: "ConnectionListView",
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
        },
    },
    methods: {
        isFollowing(userId) {
            return this.authStore.currentUser?.following?.includes(userId) || false;
        },
        async handleFollow(userId) {
            try {
                if (!this.authStore.currentUser) {
                    return;
                }

                const isFollowing = this.isFollowing(userId);
                const success = isFollowing
                    ? await this.userStore.unfollowUser(userId)
                    : await this.userStore.followUser(userId);

                if (!success) {
                    alert("Failed to update follow status. Please try again.");
                    return;
                }

                if (isFollowing) {
                    alert("User unfollowed successfully!");
                } else {
                    alert("User followed successfully!");
                }
            } catch (error) {
                console.error("Error updating follow status:", error);
                alert("Failed to update follow status. Please try again.");
            }
        }
    }
}
</script>
