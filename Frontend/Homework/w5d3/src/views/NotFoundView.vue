<template>
    <div class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-6">
        <div class="w-full max-w-2xl rounded-3xl bg-white/30 dark:bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl p-10 text-center">
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">404 Error</p>
            <h1 class="mt-4 text-5xl font-bold text-gray-900 dark:text-white">Page not found</h1>
            <p class="mt-6 text-lg text-gray-600 dark:text-gray-300">
                The page you are looking for does not exist or may have been moved.
            </p>

            <div class="mt-8 flex justify-center gap-4">
                <router-link
                    to="/"
                    class="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700"
                >
                    Back Home
                </router-link>
                <router-link
                    to="/dashboard"
                    class="px-6 py-3 rounded-lg bg-gray-200 text-gray-800 font-medium shadow hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                >
                    Dashboard
                </router-link>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'NotFoundView',
}
</script>
