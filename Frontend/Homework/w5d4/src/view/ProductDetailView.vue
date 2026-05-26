<template>
  <div class="max-w-4xl mx-auto p-8">
    <div v-if="product" class="bg-white rounded-lg shadow p-8">
      <div class="text-7xl mb-6">{{ product.image }}</div>
      <h1 class="text-4xl font-bold text-gray-800 mb-3">{{ product.name }}</h1>
      <p class="text-gray-600 mb-4">{{ product.description }}</p>
      <p class="text-lg text-gray-700 mb-2">Category: {{ product.category }}</p>
      <p class="text-lg text-gray-700 mb-2">Rating: {{ product.rating }}</p>
      <p class="text-lg text-gray-700 mb-6">Stock: {{ product.stock }}</p>
      <p class="text-3xl font-bold text-emerald-600 mb-6">${{ product.price }}</p>

      <button
        @click="cart.addItem(product)"
        class="px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition"
      >
        Add to Cart
      </button>
    </div>

    <div v-else class="bg-white rounded-lg shadow p-8 text-center">
      <h1 class="text-3xl font-bold text-gray-800 mb-3">Product not found</h1>
      <router-link
        to="/shop"
        class="inline-block px-6 py-3 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition"
      >
        Back to Shop
      </router-link>
    </div>
  </div>
</template>

<script>
import { useCartStore } from '@/stores/cart'
import { useProductsStore } from '@/stores/products'

export default {
  name: 'ProductDetailView',
  computed: {
    product() {
      const productsStore = useProductsStore()
      return productsStore.getProductById(Number(this.$route.params.id))
    }
  },
  setup() {
    const cart = useCartStore()
    return { cart }
  }
}
</script>
