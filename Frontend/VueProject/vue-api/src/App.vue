

<template>
  <main class="app">
    <Nav />
    <router-view class="pt-20"></router-view>
  </main>
</template>
<script>
// Add component logic here when needed
import Data from './components/Data.vue';
import Homepage from './components/Homepage.vue';
import Nav from './components/Nav.vue';
import { createRouter, createWebHistory } from 'vue-router';
export default {
  components: {
    Data,
    Homepage,
    Nav
  }
};

</script>
