<script setup>
import { onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import NavBar from '@/components/common/NavBar.vue'
import CartView from './components/cart/CartView.vue'
import { useCartStore } from '@/stores/cart'

const productsStore = useProductsStore()
const cartStore = useCartStore()

onMounted(async () => {
  await productsStore.fetchProducts()
  console.log(productsStore.products)
})
</script>

<template>
  <div>
    <NavBar />
    <CartView v-if="cartStore.showCart == true" />
    <router-view />
  </div>
</template>

<style scoped></style>
