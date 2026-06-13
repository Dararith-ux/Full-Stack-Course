<script setup>
import { onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import NavBar from '@/components/NavBar.vue'

const productsStore = useProductsStore()

onMounted(async () => {
  await productsStore.fetchProducts()
  console.log(productsStore.products)
})
</script>

<template>
  <div>
    <NavBar />
    <router-view />
  </div>
</template>

<style scoped></style>