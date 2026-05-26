<script>
import NavBar from './components/NavBar.vue'
import { useCartStore } from './stores/cart'
import { useUserStore } from './stores/user'

export default {
  name: 'App',
  components: {
    NavBar
  },
  mounted() {
    const cartStore = useCartStore()
    const userStore = useUserStore()

    cartStore.loadFromLocalStorage()
    userStore.loadUserData()
  }
}
</script>

<template>
  <div>
    <NavBar />
    <router-view />
  </div>
</template>
