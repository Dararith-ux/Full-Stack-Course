<template>
    <div class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800">
        <div class="flex flex-col items-center justify-center py-4 px-20">
            <h1 class="text-gray-200 text-3xl font-semibold">User View</h1>
            <div class="grid grid-cols-5 md:grid-cols-4 gap-6 pt-6">
                <UserCard v-for="user in filteredUsers()" :key="user.id" :user="user" />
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
    computed:{
        searchQuery() {
            return this.$route.query.search || '';
        },
        roleFilter() {
            return this.$route.query.role || 'all';
        },
        sortBy (){
            return this.$route.query.sort || 'name';
        }
    },
    methods:
    {
        filteredUsers(){
            let result = [...this.users];
            if(this.searchQuery){
                result = result.filter(user => user.name.toLowerCase().includes(this.searchQuery.toLowerCase()));
            }
            if(this.roleFilter !== 'all'){
                result = result.filter(user => user.role === this.roleFilter);
            }
            if(this.sortBy === 'name'){
                result.sort((a,b) => a.name.localeCompare(b.name));
            }
            result.sort((a,b) => a.followers - b.followers);
            return result;
        }
    }
};
</script>
