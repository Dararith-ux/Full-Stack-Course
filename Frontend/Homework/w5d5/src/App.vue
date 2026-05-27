<script>
import NavBar from "./components/NavBar.vue";
import DashboardLayout from "./layouts/DashboardLayout.vue";
export default {
  name: "app",
  components: {
    NavBar,
    DashboardLayout
  }
}</script>

<template>
  <div class="app">
    <DashboardLayout />
  </div>
</template>