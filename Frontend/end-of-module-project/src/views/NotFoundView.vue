<template>
    <div class="min-h-screen flex flex-col">
        <div class="flex-grow flex items-center justify-center px-6">
        <div class="text-center">
            <h1 class="text-6xl font-extrabold text-gray-900 mb-4">404</h1>
            <p class="text-xl text-gray-600 mb-8">Oops! The page you're looking for doesn't exist.</p>
            <router-link to="/" class="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors">Go Back Home</router-link>
        </div>
        </div>
    </div>
</template>
<script>
export default {
    name: 'NotFoundView',
}
</script>