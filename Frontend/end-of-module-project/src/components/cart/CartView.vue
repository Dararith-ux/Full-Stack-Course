<template>
  <div class="fixed inset-0 z-50 bg-black/45">
    <div class="absolute inset-0" @click="closeCart"></div>
    <aside
      class="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white border-l-4 border-black text-black shadow-2xl animate-slide-left"
      aria-label="Shopping cart"
    >
      <div class="flex items-center justify-between border-b-4 border-black px-6 py-5 bg-white">
        <div>
          <h2 class="text-xl font-black uppercase text-black font-display">{{ t('common.yourCart.yourCart') }}</h2>
          <p class="text-xs font-mono text-gray-500">{{ cartStore.itemCount }} {{ t('common.yourCart.items') }}</p>
        </div>

        <button @click="closeCart" class="text-3xl leading-none text-black font-bold hover:text-red-500 transition-colors cursor-pointer">
          ×
        </button>
      </div>

      <div
        v-if="cartStore.cartItems.length === 0"
        class="flex flex-1 flex-col items-center justify-center px-6 text-center"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="mb-5 size-24 text-black border-2 border-black bg-accent p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25h9.75c.621 0 1.164-.42 1.318-1.021l1.432-5.58A1.125 1.125 0 0018.91 6H5.37m2.13 8.25L5.106 5.272M7.5 14.25L6.75 17.25h10.5M9 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm9 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
          />
        </svg>
        <p class="text-xl font-black uppercase text-black font-display">{{ t('common.emptyCart.title') }}</p>
        <p class="mt-2 max-w-xs text-sm text-gray-600 font-medium">{{ t('common.emptyCart.subtitle') }}</p>
        <button
          @click="closeCart"
          class="mt-6 border-2 border-black bg-black text-white hover:bg-accent hover:text-black font-black uppercase tracking-wider px-5 py-3 text-sm rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
        >
          {{ t('common.emptyCart.continueShopping') }}
        </button>
      </div>

      <template v-else>
        <ul class="flex-1 space-y-4 overflow-y-auto px-6 py-6 bg-slate-50">
          <CartItem v-for="item in cartStore.cartItems" :key="item.id" :item="item" />
        </ul>

        <div class="border-t-4 border-black px-6 py-5 bg-white">
          <dl class="space-y-3 text-sm text-black font-medium">
            <div class="flex justify-between items-center">
              <dt class="font-mono text-xs uppercase tracking-wider text-gray-600">{{ t('common.yourCart.checkoutInfo.subtotal') }}</dt>
              <dd class="font-bold font-mono text-black">${{ cartStore.subTotal.toFixed(2) }}</dd>
            </div>

            <div class="flex justify-between items-center">
              <dt class="font-mono text-xs uppercase tracking-wider text-gray-600">{{ t('common.yourCart.checkoutInfo.vat') }}</dt>
              <dd class="font-bold font-mono text-black">${{ cartStore.tax.toFixed(2) }}</dd>
            </div>

            <div class="flex justify-between items-center">
              <dt class="font-mono text-xs uppercase tracking-wider text-gray-600">{{ t('common.yourCart.checkoutInfo.shipping') }}</dt>
              <dd class="font-bold font-mono text-black">${{ cartStore.shipping.toFixed(2) }}</dd>
            </div>

            <div class="flex justify-between items-center border-t-2 border-black pt-3 text-base font-black uppercase text-black font-display">
              <dt>{{ t('common.yourCart.checkoutInfo.total') }}</dt>
              <dd class="font-mono text-lg font-black text-black bg-accent px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">${{ cartStore.total.toFixed(2) }}</dd>
            </div>
          </dl>

          <button
            @click="$router.push('/checkout'); closeCart();"
            class="mt-5 w-full border-2 border-black bg-accent text-black hover:bg-black hover:text-white font-black uppercase tracking-wider px-5 py-3 text-sm rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
          >
            {{ t('common.yourCart.checkoutInfo.checkOut') }}
          </button>

          <button @click="$router.push('/products'); closeCart();" class="mt-4 w-full text-center text-xs font-mono font-bold uppercase tracking-wider text-black hover:underline cursor-pointer block">
            {{ t('common.yourCart.checkoutInfo.continueShopping') }}
          </button>
        </div>
      </template>
    </aside>
  </div>
</template>

<script>
import { useCartStore } from '@/stores/cart'
import CartItem from './CartItem.vue'
import { useI18n } from 'vue-i18n'
export default {
  name: 'CartSummary',

  components: {
    CartItem
  },

  setup() {
    const cartStore = useCartStore()
    const { t } = useI18n()
    return { cartStore,t }
  },
  methods: {
    closeCart() {
      this.cartStore.showCart = false
    }
  },

  mounted() {
    document.body.style.overflow = 'hidden'
  },

  unmounted() {
    document.body.style.overflow = ''
  }
}
</script>
