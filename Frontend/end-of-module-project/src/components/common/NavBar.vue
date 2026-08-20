<template>
  <div class="sticky top-0 z-50 border-b-4 border-black bg-white">
    <div class="mx-auto max-w-7xl px-4 py-4 sm:px-6">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <div class="flex h-8 w-8 items-center justify-center">
            <img src="../../assets/logo/logo.png" alt="">
          </div>
          <span class="font-display text-xl font-black uppercase tracking-tight text-black">ShopLane</span>
        </div>

        <nav class="hidden items-center gap-6 md:flex">
          <router-link
            to="/"
            class="rounded-none border-2 border-transparent px-3 py-1.5 text-sm font-bold uppercase tracking-wider text-black transition-all hover:border-black hover:bg-accent"
            exact-active-class="bg-accent !border-black">
            {{ t('common.nav.home') }}
          </router-link>
          <router-link
            to="/products"
            class="rounded-none border-2 border-transparent px-3 py-1.5 text-sm font-bold uppercase tracking-wider text-black transition-all hover:border-black hover:bg-accent"
            active-class="bg-accent !border-black">
            {{ t('common.nav.products') }}
          </router-link>
          <router-link
            to="/your-orders"
            class="rounded-none border-2 border-transparent px-3 py-1.5 text-sm font-bold uppercase tracking-wider text-black transition-all hover:border-black hover:bg-accent"
            active-class="bg-accent !border-black">
            {{ t('common.nav.yourOrder') }}
          </router-link>
        </nav>

        <div class="flex items-center gap-3 sm:gap-5">
          <button
            @click="goToProductsSearch"
            class="hidden items-center justify-center rounded-none border-2 border-black bg-white p-2 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] md:flex">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
          </button>

          <button
            @click="toggleCart"
            class="relative flex items-center justify-center rounded-none border-2 border-black bg-white p-2 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9M9 21a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm8 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0z" />
            </svg>
            <span class="absolute -right-2.5 -top-2.5 flex h-5 min-w-[20px] items-center justify-center rounded-none border-2 border-black bg-accent px-1 text-[10px] font-mono font-bold text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
              {{ cartStore.itemCount }}
            </span>
          </button>

          <button
            class="hidden items-center gap-1.5 rounded-none border-2 border-black bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] md:flex">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 14a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z" />
            </svg>
            {{ t('common.nav.signin') }}
          </button>

          <button
            @click="toggleLocale"
            class="hidden items-center gap-1.5 rounded-none border-2 border-black bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] md:flex">
            {{ locale === 'en' ? 'KHMER' : 'ENGLISH' }}
          </button>

          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="flex items-center justify-center rounded-none border-2 border-black bg-black p-2 text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] md:hidden"
            :aria-expanded="mobileMenuOpen ? 'true' : 'false'"
            aria-label="Toggle mobile menu">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      <div
        v-if="mobileMenuOpen"
        class="mt-4 space-y-2 border-4 border-black bg-white p-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:hidden">
        <button
          @click="goToProductsSearch"
          class="flex w-full items-center justify-between border-2 border-black bg-white px-4 py-3 text-left text-sm font-black uppercase tracking-wider text-black">
          <span>Search</span>
          <span class="font-mono text-xs text-gray-500">{{ t('common.nav.products') }}</span>
        </button>

        <button
          @click="closeMobileMenu"
          class="flex w-full items-center justify-between border-2 border-black bg-white px-4 py-3 text-left text-sm font-black uppercase tracking-wider text-black">
          <span>{{ t('common.nav.signin') }}</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 14a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z" />
          </svg>
        </button>

        <button
          @click="toggleMobileLocale"
          class="flex w-full items-center justify-between border-2 border-black bg-accent px-4 py-3 text-left text-sm font-black uppercase tracking-wider text-black">
          <span>Language</span>
          <span class="font-mono text-xs">{{ locale === 'en' ? 'KH' : 'EN' }}</span>
        </button>

        <button
          @click="toggleMobileCart"
          class="flex w-full items-center justify-between border-2 border-black bg-black px-4 py-3 text-left text-sm font-black uppercase tracking-wider text-white">
          <span>Cart</span>
          <span class="min-w-[28px] border-2 border-black bg-accent px-2 py-0.5 text-center font-mono text-xs text-black">
            {{ cartStore.itemCount }}
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useProductsStore } from '@/stores/products'

export default {
  name: 'NavBar',
  setup() {
    const router = useRouter()
    const cartStore = useCartStore()
    const productsStore = useProductsStore()
    const { t, locale } = useI18n()
    const mobileMenuOpen = ref(false)

    const currentLocale = computed({
      get: () => locale.value,
      set: (value) => {
        locale.value = value
        localStorage.setItem('language', value)
      }
    })

    const closeMobileMenu = () => {
      mobileMenuOpen.value = false
    }

    const toggleLocale = () => {
      currentLocale.value = currentLocale.value === 'en' ? 'kh' : 'en'
    }

    const goToProductsSearch = () => {
      router.push({ name: 'products', query: { search: productsStore.inputSearch } })
      closeMobileMenu()
    }

    const toggleCart = () => {
      cartStore.showCart = !cartStore.showCart
    }

    const toggleMobileCart = () => {
      toggleCart()
      closeMobileMenu()
    }

    const toggleMobileLocale = () => {
      toggleLocale()
      closeMobileMenu()
    }

    return {
      cartStore,
      closeMobileMenu,
      goToProductsSearch,
      locale,
      mobileMenuOpen,
      productsStore,
      t,
      toggleCart,
      toggleLocale,
      toggleMobileCart,
      toggleMobileLocale,
    }
  },
}
</script>
