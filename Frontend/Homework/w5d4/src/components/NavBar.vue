<!-- components/Navbar.vue -->
<template>
  <nav class="bg-white shadow-lg">
    <div class="max-w-7xl mx-auto px-8 py-4">
      <div class="flex justify-between items-center">
        <!-- Logo -->
        <router-link to="/" class="text-2xl font-bold text-emerald-600">
          🛍️ ShopHub
        </router-link>
        
        <!-- Navigation Links -->
        <div class="flex items-center gap-6">
          <router-link 
            to="/shop"
            class="px-4 py-2 rounded-lg hover:bg-gray-100 transition font-semibold">
            Shop
          </router-link>
          
          <!-- Cart Button -->
          <router-link 
            to="/cart"
            class="relative px-4 py-2 rounded-lg hover:bg-gray-100 transition font-semibold">
            🛒 Cart
            <span 
              v-if="cart.itemCount > 0"
              class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
              {{ cart.itemCount }}
            </span>
          </router-link>
          
          <!-- User Menu -->
          <div v-if="user.isLoggedIn">
            <router-link 
              to="/profile"
              class="px-4 py-2 rounded-lg hover:bg-gray-100 transition font-semibold">
              👤 {{ user.userName }}
            </router-link>
          </div>
          <button 
            v-else
            @click="showLogin"
            class="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition font-semibold">
            Login
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'

export default {
  name: 'Navbar',
  setup() {
    const cart = useCartStore()
    const user = useUserStore()
    return { cart, user }
  },
  methods: {
    showLogin() {
      this.$router.push('/login')
    }
  }
}
</script>