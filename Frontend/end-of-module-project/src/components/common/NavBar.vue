<template>
  <div class="sticky top-0 z-50 bg-white border-b-4 border-black">
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div
          class="w-8 h-8 bg-accent border-2 border-black rounded-none flex items-center justify-center shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
          <span class="text-black font-black text-sm">S</span>
        </div>
        <span class="text-xl font-black text-black uppercase tracking-tight font-display">ShopLane</span>
      </div>

      <nav class="hidden md:flex items-center gap-6">
        <router-link to="/"
          class="text-sm font-bold uppercase tracking-wider text-black hover:bg-accent border-2 border-transparent hover:border-black px-3 py-1.5 transition-all rounded-none"
          exact-active-class="bg-accent !border-black">
          {{ t('common.nav.home') }}
        </router-link>
        <router-link to="/products"
          class="text-sm font-bold uppercase tracking-wider text-black hover:bg-accent border-2 border-transparent hover:border-black px-3 py-1.5 transition-all rounded-none"
          active-class="bg-accent !border-black">
          {{ t('common.nav.products') }}
        </router-link>
        <router-link to="/your-orders"
          class="text-sm font-bold uppercase tracking-wider text-black hover:bg-accent border-2 border-transparent hover:border-black px-3 py-1.5 transition-all rounded-none"
          active-class="bg-accent !border-black">
          {{ t('common.nav.yourOrder') }}
        </router-link>
      </nav>

      <div class="flex items-center gap-5">
        <button @click="$router.push({ name: 'products', query: { search: productsStore.inputSearch } })"
          class="border-2 border-black p-2 bg-white text-black rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 active:translate-x-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
        </button>
        <button @click="cartStore.showCart = !cartStore.showCart"
          class="relative border-2 border-black p-2 bg-white text-black rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 active:translate-x-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9M9 21a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm8 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0z" />
          </svg>
          <span
            class="absolute -top-2.5 -right-2.5 flex h-5 min-w-[20px] items-center justify-center border-2 border-black bg-accent px-1 text-[10px] font-mono font-bold text-black rounded-none shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">{{
              cartStore.itemCount }}</span>
        </button>
        <button
          class="hidden md:flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-black bg-white border-2 border-black px-4 py-2 rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 active:translate-x-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 14a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z" />
          </svg>
          {{ t('common.nav.signin') }}
        </button>
        <button @click="toggleLocale"
          class="hidden md:flex items-center gap-1.5 text-s font-black uppercase tracking-wider text-black bg-white border-2 border-black px-4 py-2 rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 active:translate-x-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
          {{ locale === 'en' ? '🇰🇭 ខ្មែរ' : '🇺🇸 English' }}
        </button>
      </div>
    </div>
  </div>
</template>
<script>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '@/stores/cart'
import { useProductsStore } from '@/stores/products'

export default {
  name: 'NavBar',
  setup() {
    const cartStore = useCartStore()
    const productsStore = useProductsStore()
    const { t, locale } = useI18n()

    const currentLocale = computed({
      get: () => locale.value,
      set: (value) => {
        locale.value = value
        localStorage.setItem('language', value)
      }
    })

    const toggleLocale = () => {
      currentLocale.value = currentLocale.value === 'en' ? 'kh' : 'en'
    }

    return {
      cartStore,
      locale,
      productsStore,
      t,
      toggleLocale,
    }
  },
}
</script>
