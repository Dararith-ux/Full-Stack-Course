<template>
    <div>
        <footer class="border-t border-white/20 bg-gray-100 dark:bg-gray-900 backdrop-blur-md">
            <div class="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div class="text-center md:text-left">
                    <h3 class="text-lg font-semibold text-gray-900 dark:text-white">My Portfolio</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">
                        Building modern and clean web experiences.
                    </p>
                </div>

                <div class="flex gap-4 text-sm">
                    <router-link to="/" class="text-gray-700 dark:text-gray-200 hover:text-indigo-500">Home</router-link>
                    <router-link to="/dashboard" class="text-gray-700 dark:text-gray-200 hover:text-indigo-500">Dashboard</router-link>
                </div>

                <div class="flex gap-4">
                    <a href="https://github.com/Dararith-ux" target="_blank" class="text-gray-600 dark:text-gray-200 hover:text-indigo-500">GitHub</a>
                    <a href="#" class="text-gray-600 dark:text-gray-200 hover:text-indigo-500">LinkedIn</a>
                </div>
            </div>

            <div class="text-center text-xs text-gray-500 dark:text-gray-300 pb-6">
                © 2026 My Portfolio. All rights reserved.
            </div>
        </footer>
    </div>
</template>
<script>
export default {
  name: 'FooterView',
}
</script>
