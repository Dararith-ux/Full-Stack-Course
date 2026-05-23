<template>
    <div class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800">

        <!-- Hero Section -->
        <section class="pt-32 pb-20">
            <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

                <!-- Text -->
                <div>
                    <h1 class="text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                        Hiii there,
                        <span class="text-indigo-600">My name is Dararith</span>
                    </h1>

                    <p class="mt-6 text-lg text-gray-600 dark:text-gray-300">
                        I am passionate about leadership, collaboration, and using innovation to
                        address real-world challenges. Through teamwork, cultural exchange, and community engagement, I
                        strive to apply my skills to initiatives that support sustainable development and create
                        meaningful, lasting
                        impact.
                    </p>

                    <div class="mt-8 flex gap-4">
                        <DynamicButton text="Learn More" />
                        <Button text="Get Started" :theme="'bg-gray-200 text-gray-800 font-medium shadow hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'" />
                    </div>
                </div>

                <!-- Glass Card Visual -->
                <div class="flex justify-center hover:scale-105 transition-transform duration-300">
                    <div class="w-full max-w-md p-8 rounded-3xl
                      bg-white/30 dark:bg-white/10
                      backdrop-blur-xl
                      border border-white/20
                      shadow-xl">
                      <img src="../assets/img/pfp.png" alt="pfp" class="rounded-xl">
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
import DynamicButton from '../components/Button.vue'

export default {
    name: 'HomeView',
    components: {
        DynamicButton
    }
}
</script>