<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">

    <!-- About Me Only -->
    <section class="w-full max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-center">

      <!-- Image / Avatar -->
      <div class="flex justify-center">
        <div class="w-64 h-64 rounded-3xl bg-gradient-to-br from-indigo-400/30 to-purple-400/30 backdrop-blur-lg border border-white/20 shadow-xl flex items-center justify-center text-4xl font-bold text-white">
          ME
        </div>
      </div>

      <!-- About Text -->
      <div>
        <h2 class="text-4xl font-bold text-gray-900 dark:text-white">
          About Me
        </h2>

        <p class="mt-6 text-lg text-gray-600 dark:text-gray-300">
          I'm a passionate developer who enjoys building modern, clean, and
          user-friendly web applications. I focus on creating smooth user
          experiences with beautiful UI and efficient performance.
        </p>

        <p class="mt-4 text-gray-600 dark:text-gray-300">
          I love working with Vue, Tailwind CSS, and exploring new
          technologies to improve my skills and bring ideas to life.
        </p>

        <div class="mt-6 flex gap-4">
          <button class="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700">
            Contact Me
          </button>
          <button class="px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
            My Projects
          </button>
        </div>
      </div>

    </section>

  </div>
</template>

<script setup>
</script>

<style scoped>
</style>