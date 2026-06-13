<script setup>
import { onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'

const productStore = useProductsStore()

onMounted(async () => {
  await productStore.fetchProducts()
})
</script>

<template>
  <h1>You did it!</h1>
</template>

<style scoped></style>
