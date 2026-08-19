<template>
  <li class="flex items-start gap-4 rounded-none border-2 border-black bg-white p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-black">
    <img
      :src="item.thumbnail"
      :alt="item.title"
      class="size-20 rounded-none border-2 border-black bg-white object-contain p-2"
    />

    <div class="min-w-0 flex-1">
      <h3 class="line-clamp-2 text-sm font-black uppercase text-black font-display">{{ item.title }}</h3>
      <p class="mt-1 text-xs text-gray-500 font-mono">${{ item.price.toFixed(2) }} {{ t('common.yourCart.orderInfo.each') }}</p>
      <p class="mt-1.5 text-sm font-bold text-black font-mono bg-accent/40 border border-black px-1.5 py-0.5 inline-block">
        {{ t('common.yourCart.orderInfo.total') }}: ${{ (item.price * item.quantity).toFixed(2) }}
      </p>
    </div>

    <div class="flex flex-col items-end gap-3">
      <div class="flex items-center overflow-hidden rounded-none border-2 border-black bg-white">
        <button
          @click="changeQuantity(item.quantity - 1)"
          class="flex h-9 w-9 items-center justify-center bg-white text-base text-black font-bold transition hover:bg-accent border-r-2 border-black cursor-pointer"
        >
          -
        </button>
        <input
          :value="item.quantity"
          type="number"
          min="1"
          :max="item.stock"
          @input="changeQuantity($event.target.value)"
          class="h-9 w-12 text-center text-sm font-mono font-bold text-black outline-none"
        />
        <button
          @click="changeQuantity(item.quantity + 1)"
          class="flex h-9 w-9 items-center justify-center bg-white text-base text-black font-bold transition hover:bg-accent border-l-2 border-black cursor-pointer"
        >
          +
        </button>
      </div>

      <button @click="cartStore.removeFromCart(item.id)" class="text-xs font-mono font-bold uppercase text-black hover:text-red-500 transition-colors cursor-pointer">
        {{ t('common.yourCart.orderInfo.remove') }}
      </button>
    </div>
  </li>
</template>

<script>
import { useCartStore } from '@/stores/cart'
import {useI18n} from 'vue-i18n'
export default {
  name: 'CartItem',
  props: {
    item: {
      type: Object,
      required: true
    }
  },
  setup() {
    const { t } = useI18n()
    const cartStore = useCartStore()
    return { cartStore ,t}
  },
  methods: {
    changeQuantity(quantity) {
      this.cartStore.updateQuantity(this.item.id, quantity)
    }
  }
}
</script>
