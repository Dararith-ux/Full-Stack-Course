<template>
  <div class="fixed inset-0 z-50 bg-black/45">
    <div class="absolute inset-0" @click="closeCart"></div>
    <aside
      class="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      aria-label="Shopping cart"
    >
      <div class="flex items-center justify-between border-b border-gray-100 px-6 py-5">
        <div>
          <h2 class="text-lg font-semibold text-gray-900">Your cart</h2>
          <p class="text-sm text-gray-500">{{ cartStore.itemCount }} item{{ cartStore.itemCount === 1 ? '' : 's' }}</p>
        </div>

        <button @click="closeCart" class="text-2xl leading-none text-gray-400 transition hover:text-gray-700">
          ×
        </button>
      </div>

      <div
        v-if="cartStore.cartItems.length === 0"
        class="flex flex-1 flex-col items-center justify-center px-6 text-center"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="mb-5 size-24 text-gray-200"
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
        <p class="text-lg font-semibold text-gray-900">Your cart is empty</p>
        <p class="mt-2 max-w-xs text-sm text-gray-500">Add a product to see your order summary here.</p>
        <button
          @click="closeCart"
          class="mt-6 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          Continue shopping
        </button>
      </div>

      <template v-else>
        <ul class="flex-1 space-y-4 overflow-y-auto px-6 py-6">
          <CartItem v-for="item in cartStore.cartItems" :key="item.id" :item="item" />
        </ul>

        <div class="border-t border-gray-100 px-6 py-5">
          <dl class="space-y-3 text-sm text-gray-600">
            <div class="flex justify-between">
              <dt>Subtotal</dt>
              <dd class="font-medium text-gray-900">${{ cartStore.subTotal.toFixed(2) }}</dd>
            </div>

            <div class="flex justify-between">
              <dt>VAT</dt>
              <dd class="font-medium text-gray-900">${{ cartStore.tax.toFixed(2) }}</dd>
            </div>

            <div class="flex justify-between">
              <dt>Shipping</dt>
              <dd class="font-medium text-gray-900">${{ cartStore.shipping.toFixed(2) }}</dd>
            </div>

            <div class="flex justify-between border-t border-dashed border-gray-200 pt-3 text-base font-semibold text-gray-900">
              <dt>Total</dt>
              <dd>${{ cartStore.total.toFixed(2) }}</dd>
            </div>
          </dl>

          <button
            @click="$router.push('/checkout')"
            class="mt-5 w-full rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Checkout
          </button>

          <button @click="$router.push('/products')" class="mt-3 w-full text-sm text-gray-500 underline underline-offset-4">
            Continue shopping
          </button>
        </div>
      </template>
    </aside>
  </div>
</template>

<script>
import { useCartStore } from '@/stores/cart'
import CartItem from './CartItem.vue'

export default {
  name: 'CartSummary',

  components: {
    CartItem
  },

  setup() {
    const cartStore = useCartStore()
    return { cartStore }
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
