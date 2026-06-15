<template>
  <div class="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <span class="text-white font-bold text-sm">S</span>
        </div>
        <span class="text-xl font-bold text-gray-900 tracking-tight">ShopLane</span>
      </div>

      <nav class="hidden md:flex items-center gap-8">
        <a href="#" class="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">New Arrivals</a>
        <a href="#" class="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">Men</a>
        <a href="#" class="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">Women</a>
        <a href="#" class="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">Sale</a>
      </nav>

      <div class="flex items-center gap-5">
        <button class="text-gray-500 hover:text-indigo-600 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
        </button>
        <button @click="cartStore.showCart = !cartStore.showCart" class="relative text-gray-500 hover:text-indigo-600 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9M9 21a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm8 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0z" />
          </svg>
          <span class="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">{{ cartStore.itemCount }}</span>
        </button>
        <button class="hidden md:flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 14a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z" />
          </svg>
          Sign In
        </button>
      </div>
    </div>
  </div>
</template>
<script>
import { useCartStore } from '@/stores/cart'
export default {

    name : 'NavBar',
    data(){
        return {
            cartStore: useCartStore()
        }
    },
}
</script>
