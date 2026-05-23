<script setup>
import NavView from './views/NavView.vue'
import { RouterView } from 'vue-router'
import Footer from './views/Footer.vue'
</script>

<template>
  <div>
    <NavView class="fixed top-0 left-0 w-full z-50 border-b border-gray-200 dark:border-gray-600" />
    <RouterView class="pt-16" />
    <Footer />
  </div>
</template>
