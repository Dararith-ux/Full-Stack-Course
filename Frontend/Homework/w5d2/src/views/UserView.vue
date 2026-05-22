<template>
    <div class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800">
        <div class="flex flex-col items-center justify-center py-4 px-20">
            <h1 class="text-gray-900 dark:text-gray-200 text-3xl font-semibold">
                User View
            </h1>

            <div class="search-bar w-full flex justify-center mt-4 gap-6">

                <div><input v-model="searchUsername" type="text" placeholder="Search users..."
                        class="px-4 py-2 rounded-lg bg-white text-gray-900 dark:text-white dark:bg-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 w-full md:w-96" />
                </div>

                <div class="flex justify-center items-center gap-6">
                    <h1 class="text-gray-200 font-semibold">Sort by</h1>
                    <select v-model="selectedSort" class=" px-4 py-2 rounded-lg bg-white text-gray-900 dark:text-white dark:bg-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500">
                        <option value="name">Name</option>
                        <option value="followers">Followers</option>
                    </select>
                    <h1 class="text-gray-200 font-semibold">Role</h1>
                    <select v-model="roleFilter" class=" px-4 py-2 rounded-lg bg-white text-gray-900 dark:text-white dark:bg-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500">
                        <option value="all">All</option>
                        <option value="admin">Admin</option>
                        <option value="staff">Staff</option>
                        <option value="manager">Manager</option>
                        <option value="intern">Intern</option>
                    </select>
                </div>
            </div>

            <div class="grid grid-cols-5 md:grid-cols-4 gap-6 pt-6">
                <UserCard v-for="user in filteredUsers" :key="user.id" :user="user" class="cursor-pointer"
                    @click="userDetail(user.username)" />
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
            users: users,
            searchUsername: this.$route.query.search || '',
            selectedSort: this.$route.query.sort || 'name',
            roleFilter: this.$route.query.role || 'all'
        };
    },

    computed: {
        filteredUsers() {
            let result = [...this.users];

            if (this.searchUsername) {
                result = result.filter(user =>
                    user.username.toLowerCase().includes(this.searchUsername.toLowerCase()) ||
                    user.name.toLowerCase().includes(this.searchUsername.toLowerCase())
                );
            }

            if (this.roleFilter !== 'all') {
                result = result.filter(user => user.role === this.roleFilter);
            }

            if (this.selectedSort === 'name') {
                result.sort((a, b) => a.name.localeCompare(b.name));
                // eslint-disable-next-line vue/no-side-effects-in-computed-properties
                this.$router.push({ query: { ...this.$route.query, sort: 'name' } });
            } else if (this.selectedSort === 'followers') {
                result.sort((a, b) => a.followers - b.followers);
                // eslint-disable-next-line vue/no-side-effects-in-computed-properties
                this.$router.push({ query: { ...this.$route.query, sort: 'followers' } });
            }

            if (this.roleFilter !== 'all') {
                // eslint-disable-next-line vue/no-side-effects-in-computed-properties
                result = result.filter(user => user.role === this.roleFilter);
                this.$router.push({ query: { ...this.$route.query, role: this.roleFilter } });
            } 

            return result;
        }
    },

    methods: {
        userDetail(username) {
            this.$router.push({
                name: 'user-detail',
                params: {
                    username: username
                }
            });
        }
    }
};
</script>