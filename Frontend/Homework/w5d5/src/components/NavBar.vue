<template>
    <nav class="w-full bg-white text-amber-200 shadow-md px-6 py-4 flex items-center justify-between">
        <div class="text-xl font-bold text-blue-600">
            🌐 SocialHub
        </div>

        <div class="flex items-center gap-4">
            <a href="#" class="text-gray-700 hover:text-blue-600 font-medium">Home</a>
            <a href="#" class="text-gray-700 hover:text-blue-600 font-medium">Explore</a>
            <a href="#" class="text-gray-700 hover:text-blue-600 font-medium">Profile</a>
            <button class="relative bg-blue-100 text-blue-600 px-3 py-1 rounded-full font-medium hover:bg-blue-200">
                🔔 3
            </button>
        </div>
    </nav>
</template>
<script>
export default {
    name: "NavBar"
}
</script>