<template>
    <div class="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div class="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
            <h2 class="text-2xl font-bold text-center text-gray-800 mb-6">
                Register
            </h2>

            <form class="space-y-5" @submit.prevent="handleRegister">
                <!-- Email -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                        Email
                    </label>
                    <input v-model="user.email" type="email" placeholder="Enter your email"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>

                <!-- Password -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                        Password
                    </label>
                    <input v-model="user.password" type="password" placeholder="Enter your password"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>

                <!-- Role -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                        Select Role
                    </label>
                    <select v-model="user.role"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        <option value="">Choose a role</option>
                        <option value="admin">Admin</option>
                        <option value="student">Student</option>
                        <option value="teacher">Teacher</option>
                    </select>
                </div>

                <!-- Button -->
                <button type="submit"
                        :disabled="!isFormValid"
                        class="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                    Register
                </button>
            </form>

            <p class="mt-6 text-center text-sm text-gray-500">
                Already have an account?
                <router-link to="/login" class="font-medium text-blue-600 hover:text-blue-700">Login</router-link>
            </p>
        </div>
    </div>
</template>
<script>
export default {
    name: "RegisterView",
    data() {
        return {
            user: {
                email: '',
                password: '',
                role: '',
            }
        }
    },
    computed: {
        isFormValid() {
            return this.user.email && this.user.password && this.user.role && this.validateEmail;
        },
        validateEmail() {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailPattern.test(this.user.email);
        }
    },
    methods: {
        handleRegister() {
            if (this.isFormValid) {
                localStorage.setItem('user', JSON.stringify(this.user));
                localStorage.setItem('currentUser', JSON.stringify(this.user));
                this.$router.push('/');
            } else {
                alert('Please fill in all fields and select a role.');
            }
        }
    }
}
</script>
