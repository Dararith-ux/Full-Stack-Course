<template>
  <li class="flex items-start gap-4 rounded-2xl border border-gray-100 p-4">
    <img
      :src="item.thumbnail"
      :alt="item.title"
      class="size-20 rounded-xl bg-gray-50 object-contain p-2"
    />

    <div class="min-w-0 flex-1">
      <h3 class="line-clamp-2 text-sm font-semibold text-gray-900">{{ item.title }}</h3>
      <p class="mt-1 text-sm text-gray-600">${{ item.price.toFixed(2) }} each</p>
      <p class="mt-1 text-sm font-semibold text-gray-900">
        ${{ (item.price * item.quantity).toFixed(2) }}
      </p>
    </div>

    <div class="flex flex-col items-end gap-3">
      <div class="flex items-center overflow-hidden rounded-xl border border-gray-200">
        <button
          @click="changeQuantity(item.quantity - 1)"
          class="flex h-9 w-9 items-center justify-center bg-gray-50 text-base text-gray-700 transition hover:bg-gray-100"
        >
          -
        </button>
        <input
          :value="item.quantity"
          type="number"
          min="1"
          :max="item.stock"
          @input="changeQuantity($event.target.value)"
          class="h-9 w-12 border-x border-gray-200 text-center text-sm outline-none"
        />
        <button
          @click="changeQuantity(item.quantity + 1)"
          class="flex h-9 w-9 items-center justify-center bg-gray-50 text-base text-gray-700 transition hover:bg-gray-100"
        >
          +
        </button>
      </div>

      <button @click="cartStore.removeFromCart(item.id)" class="text-sm text-red-500 transition hover:text-red-600">
        Remove
      </button>
    </div>
  </li>
</template>

<script>
import { useCartStore } from '@/stores/cart'

export default {
  name: 'CartItem',
  props: {
    item: {
      type: Object,
      required: true
    }
  },
  setup() {
    const cartStore = useCartStore()
    return { cartStore }
  },
  methods: {
    changeQuantity(quantity) {
      this.cartStore.updateQuantity(this.item.id, quantity)
    }
  }
}
</script>
