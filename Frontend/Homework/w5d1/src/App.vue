<script setup>
import HomeView from './views/HomeView.vue'
import NavView from './views/NavView.vue'
import AboutmeView from './views/AboutmeView.vue';
import Footer from './views/Footer.vue';
</script>

<template>
  <div>
    <NavView  class="fixed top-0 left-0 w-full z-50 border-b border-gray-200 dark:border-gray-600"/>
    <HomeView />
    <AboutmeView />
    <Footer />
  </div>

</template>

<style scoped></style>
