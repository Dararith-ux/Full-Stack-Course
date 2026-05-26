<template>
  <div class="max-w-5xl mx-auto p-8">
    <h1 class="text-4xl font-bold text-gray-800 mb-8">Your Cart</h1>

    <div v-if="cart.isEmpty" class="bg-white rounded-lg shadow p-10 text-center">
      <p class="text-5xl mb-4">🛒</p>
      <h2 class="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
      <p class="text-gray-600 mb-6">Add a few products from the shop to get started.</p>
      <router-link
        to="/shop"
        class="inline-block px-6 py-3 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-600 transition"
      >
        Back to Shop
      </router-link>
    </div>

    <div v-else class="grid gap-6">
      <div
        v-for="item in cart.cartItems"
        :key="item.id"
        class="bg-white rounded-lg shadow p-6 flex items-center justify-between gap-4"
      >
        <div class="flex items-center gap-4">
          <div class="text-4xl">{{ item.image }}</div>
          <div>
            <h2 class="text-xl font-bold text-gray-800">{{ item.name }}</h2>
            <p class="text-gray-600">${{ item.price }} each</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button
            @click="cart.updateQuantity(item.id, item.quantity - 1)"
            class="w-10 h-10 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
          >
            -
          </button>
          <span class="w-8 text-center font-semibold">{{ item.quantity }}</span>
          <button
            @click="cart.updateQuantity(item.id, item.quantity + 1)"
            class="w-10 h-10 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
          >
            +
          </button>
          <button
            @click="cart.removeItem(item.id)"
            class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Remove
          </button>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6 flex items-center justify-between">
        <div>
          <p class="text-gray-600">Items: {{ cart.itemCount }}</p>
          <p class="text-3xl font-bold text-emerald-600">${{ cart.subtotalPrice }}</p>
        </div>
        <button
          @click="cart.clearCart()"
          class="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-black transition"
        >
          Clear Cart
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { useCartStore } from '@/stores/cart'

export default {
  name: 'CartView',
  setup() {
    const cart = useCartStore()
    return { cart }
  }
}
</script>
