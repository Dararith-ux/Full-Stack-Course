<template>
    <div class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800">
        <div class="flex flex-col items-center justify-center py-4 px-20">
            <h1 class="text-gray-200 text-3xl font-semibold">User View</h1>
            <div class="grid grid-cols-5 md:grid-cols-4 gap-6 pt-6">
                <UserCard v-for="user in users" :key="user.id" :user="user" @click="viewUserDetail(user.id)" />
            </div>
        </div>
    </div>
</template>
<script>
import UserCard from '@/components/UserCard.vue';
import users from '@/assets/data.js';
export default {
    name: "UserView",
    components: {
        UserCard
    },
    data() {
        return {
            users: users
        };
    },
    methods:
    {
        viewUserDetail(userId) {
            this.$router.push(`/user/${userId}`);
        }
    }
};
</script>
