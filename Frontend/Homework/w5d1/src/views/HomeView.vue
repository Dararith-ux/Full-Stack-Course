<template>
    <div class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800">

        <!-- Hero Section -->
        <section class="pt-32 pb-20">
            <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

                <!-- Text -->
                <div>
                    <h1 class="text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                        Build Smarter,
                        <span class="text-indigo-600">Launch Faster</span>
                    </h1>

                    <p class="mt-6 text-lg text-gray-600 dark:text-gray-300">
                        Create beautiful and modern web apps with ease. Designed for speed,
                        performance, and a smooth user experience.
                    </p>

                    <div class="mt-8 flex gap-4">
                        <button
                            class="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700">
                            Get Started
                        </button>
                        <button
                            class="px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
                            Learn More
                        </button>
                    </div>
                </div>

                <!-- Glass Card Visual -->
                <div class="flex justify-center">
                    <div class="w-full max-w-md p-8 rounded-3xl
                      bg-white/30 dark:bg-white/10
                      backdrop-blur-xl
                      border border-white/20
                      shadow-xl">
                        <h2 class="text-xl font-semibold text-gray-900 dark:text-white">Dashboard Preview</h2>

                        <div class="mt-6 space-y-4">
                            <div class="h-4 bg-white/40 rounded"></div>
                            <div class="h-4 bg-white/30 rounded w-5/6"></div>
                            <div class="h-4 bg-white/20 rounded w-2/3"></div>
                        </div>

                        <div class="mt-6 h-32 rounded-xl bg-gradient-to-r from-indigo-400/40 to-purple-400/40"></div>
                    </div>
                </div>

            </div>
        </section>

        <!-- Features -->
        <section class="pb-20">
            <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">

                <div class="p-6 rounded-2xl bg-white/40 backdrop-blur-md border border-white/20">
                    <h3 class="font-semibold text-lg">Fast</h3>
                    <p class="text-gray-600 mt-2">Optimized performance out of the box.</p>
                </div>

                <div class="p-6 rounded-2xl bg-white/40 backdrop-blur-md border border-white/20">
                    <h3 class="font-semibold text-lg">Modern</h3>
                    <p class="text-gray-600 mt-2">Clean UI with glassmorphism design.</p>
                </div>

                <div class="p-6 rounded-2xl bg-white/40 backdrop-blur-md border border-white/20">
                    <h3 class="font-semibold text-lg">Easy</h3>
                    <p class="text-gray-600 mt-2">Simple to customize and extend.</p>
                </div>

            </div>
        </section>

    </div>
</template>
<script>
export default {
    name: 'HomeView',
}
</script>