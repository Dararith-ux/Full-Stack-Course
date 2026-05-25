<script setup>
import NavView from './views/NavView.vue'
import { RouterView } from 'vue-router'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Footer from './views/Footer.vue'

const route = useRoute()
const showNav = computed(() => route.meta.showNav !== false)
const showFooter = computed(() => route.meta.showFooter !== false)
</script>

<template>
  <div>
    <NavView
      v-if="showNav"
      class="fixed top-0 left-0 w-full z-50 border-b border-gray-200 dark:border-gray-600"
    />
    <RouterView :class="{ 'pt-16': showNav }" />
    <Footer v-if="showFooter" />
  </div>
</template>
