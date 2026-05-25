<template>
    <div class="w-full h-screen flex items-center justify-center">


        <div class="flex rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white w-full max-w-2xl">

            <!-- Left: Form Panel -->
            <div class="flex-1 p-10 flex flex-col justify-center">

                <!-- Heading -->
                <h1 class="serif text-3xl text-gray-900 leading-tight mb-1">Welcome back</h1>
                <p class="text-sm text-gray-400 font-light mb-8">Sign in to continue where you left off.</p>

                <form @submit.prevent="handleLogin">
                    <!-- Email -->
                    <div class="mb-4">
                        <label
                            class="block text-xs font-medium tracking-widest uppercase text-gray-400 mb-1.5">Email</label>
                        <input v-model="email" type="email" placeholder="you@example.com"
                            class="w-full h-11 px-3.5 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition" />
                    </div>

                    <!-- Password -->
                    <div class="mb-2">
                        <label
                            class="block text-xs font-medium tracking-widest uppercase text-gray-400 mb-1.5">Password</label>
                        <input v-model="password" type="password" placeholder="••••••••"
                            class="w-full h-11 px-3.5 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition" />
                    </div>

                    <!-- Forgot -->
                    <div class="text-right mb-6">
                        <a href="#" class="text-xs text-violet-700 hover:text-violet-900 transition">Forgot
                            password?</a>
                    </div>

                    <!-- Sign in button -->
                    <button type="submit" :disabled="!isFormValid"
                        class="w-full h-11 bg-violet-700 hover:bg-violet-800 active:scale-[0.98] text-white font-medium text-sm rounded-lg transition-all disabled:cursor-not-allowed disabled:opacity-50">
                        Sign in
                    </button>
                </form>

                <!-- Divider -->
                <div class="flex items-center gap-3 my-5">
                    <div class="flex-1 h-px bg-gray-100"></div>
                    <span class="text-xs text-gray-300">or continue with</span>
                    <div class="flex-1 h-px bg-gray-100"></div>
                </div>

                <!-- Google button -->
                <button
                    class="w-full h-11 flex items-center justify-center gap-2 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 active:scale-[0.98] transition-all">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            fill="#4285F4" />
                        <path
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            fill="#34A853" />
                        <path
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                            fill="#FBBC05" />
                        <path
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            fill="#EA4335" />
                    </svg>
                    Google
                </button>

                <!-- Sign up -->
                <p class="text-center text-xs text-gray-400 mt-6">
                    Don't have an account?
                    <router-link to="/register"
                        class="text-violet-700 font-medium hover:text-violet-900 transition">Sign up</router-link>
                </p>

            </div>

            <!-- Right: Decorative Panel -->
            <div class="hidden md:flex w-56 bg-violet-800 flex-col justify-end p-8 relative overflow-hidden">
                <svg class="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 220 520"
                    xmlns="http://www.w3.org/2000/svg">
                    <circle cx="110" cy="100" r="90" fill="none" stroke="white" stroke-width="0.8" />
                    <circle cx="110" cy="100" r="140" fill="none" stroke="white" stroke-width="0.8" />
                    <circle cx="110" cy="100" r="190" fill="none" stroke="white" stroke-width="0.8" />
                    <circle cx="110" cy="100" r="240" fill="none" stroke="white" stroke-width="0.8" />
                    <circle cx="110" cy="100" r="290" fill="none" stroke="white" stroke-width="0.8" />
                    <line x1="0" y1="0" x2="220" y2="520" stroke="white" stroke-width="0.5" />
                    <line x1="110" y1="0" x2="110" y2="520" stroke="white" stroke-width="0.5" />
                    <line x1="220" y1="0" x2="0" y2="520" stroke="white" stroke-width="0.5" />
                </svg>
                <p class="serif italic text-white text-base leading-relaxed relative z-10">
                    "The best interfaces get out of your way."
                </p>
                <p class="text-xs text-white/50 font-light mt-3 relative z-10">— Design principle</p>
            </div>

        </div>
    </div>
</template>
<script>
export default {
    name: "LoginView",
    data() {
        return {
            email: '',
            password: '',
        }
    },
    computed: {
        validateEmail() {
            const re = /\S+@\S+\.\S+/;
            return re.test(this.email);
        },
        isFormValid() {
            return this.password && this.validateEmail && this.password.length >= 6;
        }
    },
    methods: {
        handleLogin() {
            const savedUser = JSON.parse(localStorage.getItem('user') || 'null');

            if (!savedUser) {
                alert('Please register before logging in.');
                this.$router.push('/register');
                return;
            }

            if (!this.isFormValid) {
                alert('Please enter a valid email and password.');
                return;
            }

            if (savedUser.email === this.email && savedUser.password === this.password) {
                localStorage.setItem('currentUser', JSON.stringify(savedUser));
                alert('Login successful!');
                this.$router.push('/');
            } else {
                alert('Invalid email or password.');
            }
        }
    }
}
</script>
