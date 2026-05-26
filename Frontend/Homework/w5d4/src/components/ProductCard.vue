<!-- components/ProductCard.vue -->
<template>
  <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
    <!-- Image -->
    <div class="h-48 bg-gray-200 flex items-center justify-center text-6xl relative">
      {{ product.image }}
    </div>
    
    <!-- Info -->
    <div class="p-6">
      <h3 class="text-xl font-bold text-gray-800 mb-2">{{ product.name }}</h3>
      <p class="text-gray-600 mb-3 text-sm line-clamp-2">{{ product.description }}</p>
      
      <!-- Rating -->
      <div class="flex items-center gap-2 mb-3">
        <span class="text-yellow-500">⭐</span>
        <span class="font-semibold">{{ product.rating }}</span>
        <span class="text-gray-500 text-sm">({{ product.stock }} in stock)</span>
      </div>
      
      <p class="text-3xl font-bold text-emerald-600 mb-4">${{ product.price }}</p>
      
      <!-- Actions -->
      <div class="flex gap-3">
        <button 
          v-if="!cart.hasItem(product.id)"
          @click="addToCart"
          class="flex-1 px-4 py-3 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-600 transition">
          Add to Cart
        </button>
        <div v-else class="flex-1 px-4 py-3 bg-emerald-100 text-emerald-700 font-semibold rounded-lg text-center">
          ✓ In Cart
        </div>
        
        <router-link 
          :to="`/products/${product.id}`"
          class="px-4 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition">
          View
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { useCartStore } from '@/stores/cart'

export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  setup() {
    const cart = useCartStore()
    return { cart }
  },
  
  methods: {
    addToCart() {
      this.cart.addItem(this.product)
    },
    
  }
}
</script>