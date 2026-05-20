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
          My Story
        </h2>

        <p class="mt-6 text-lg text-gray-600 dark:text-gray-300">
          From a young age, I've been captivated by the magic of technology. My journey into the world of development began with a simple "Hello, World!" and has since evolved into a deep passion for building modern, clean, and user-friendly web applications. I thrive on the challenge of creating smooth user experiences with beautiful UI and efficient performance.
        </p>

        <p class="mt-4 text-gray-600 dark:text-gray-300">
          I believe that the best products are born from a combination of elegant design and robust engineering. I love working with technologies like Vue.js and Tailwind CSS to bring ideas to life. I'm a lifelong learner, constantly exploring new tools and techniques to push the boundaries of what's possible on the web.
        </p>

        <div class="mt-8">
          <!-- Skills -->
          <div>
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white">Skills</h3>
            <div class="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div v-for="(skill, index) in skills" :key="index" class="flex items-center gap-2">
                <img :src="`https://cdn.jsdelivr.net/npm/programming-languages-logos/src/${skill.icon}`" alt="Skill Icon" class="size-8">
                <span class="text-gray-700 dark:text-gray-300">{{ skill.name }}</span>
              </div>
            </div>    
          </div>

          <!-- Education -->
          <div class="mt-8">
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white">Education</h3>
            <div class="mt-4">
              <p class="text-lg text-gray-700 dark:text-gray-300 font-semibold">{{ education.degree }}</p>
              <p class="text-md text-gray-600 dark:text-gray-400">{{ education.institution }}, {{ education.duration }}</p>
            </div>
          </div>
        </div>

        <div class="mt-6 flex gap-4">
          <button class="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700">
            Contact Me
          </button>
          <button  class="px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
            <router-link to="/projects"> My Projects</router-link>
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'AboutmeView',
  data() {
    return {
      skills: [
        { name: 'Vue.js', icon: 'vue/vue.png' },
        { name: 'Tailwind CSS', icon: 'tailwind/tailwind.png' },
        { name: 'HTML5', icon: 'html/html.png' },
        { name: 'React.js', icon: 'react/react.png' },
        { name: 'JavaScript', icon: 'javascript/javascript.png' },
        { name: 'MongoDB', icon: 'mongodb/mongodb.png' }
      ],
      education: {
        degree: 'Full Stack Web Development',
        institution: 'TFDevs BootCamp',
        duration: '2026 Jan - Apr'
      }
    };
  }
}
</script>

<style scoped>
</style>
