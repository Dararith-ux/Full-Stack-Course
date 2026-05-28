<template>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div v-for="user in allUsersExcludeCurrentUser" :key="user.id" class=" bg-white rounded-xl shadow-md p-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                    <span class="text-lg text-gray-600 text-center">R</span>
                </div>
                <div>
                    <h3 class="font-semibold text-gray-800">{{ user.username }}</h3>
                    <p class="text-sm text-gray-500">@{{ user.username }}</p>
                </div>
            </div>
            <button class="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                Follow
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
        return { userStore, authStore };
    },
    computed:{
        allUsersExcludeCurrentUser(){
            const allUsers = this.userStore.loadUsers();
            const excludeCurrentUser = allUsers.filter(u => u.id !== this.authStore.currentUser?.id);
            console.log(this.authStore.currentUser);
            console.log(excludeCurrentUser);
            return excludeCurrentUser;
        }
    }
}
</script>