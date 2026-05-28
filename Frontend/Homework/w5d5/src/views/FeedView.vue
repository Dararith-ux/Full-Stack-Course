<template>
    <div class="min-h-screen bg-gray-100">
        <h1 class="text-3xl font-bold text-center pt-8">Welcome to the Feed</h1>
        <p class="text-center text-gray-600 mt-4">This is where you can see all the latest posts.</p>
        <div class="max-w-2xl mx-auto mt-8">
            <!-- Example Post -->
            <div class="bg-white p-6 rounded-lg shadow-md mb-6">
                <h2 class="text-xl font-semibold mb-2">Post Title</h2>
                <p class="text-gray-700">This is an example post content. You can replace this with actual posts from your backend.</p>
            </div>
            <!-- Add more posts here -->
        </div>
    </div>
</template>
<script>
export default {
    name: "FeedView",
    data() {return {}}
}
</script>