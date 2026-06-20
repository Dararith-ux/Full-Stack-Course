<template>
  <div class="min-h-screen bg-gray-50">
    <div class="mx-auto max-w-6xl px-4 py-10 lg:px-8">
      <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.28em] text-gray-400">Order history</p>
          <h1 class="mt-2 text-3xl font-semibold tracking-tight text-gray-900">Your orders</h1>
          <p class="mt-2 text-sm text-gray-500">Products you already checked out are stored here.</p>
        </div>

        <router-link
          to="/products"
          class="inline-flex items-center justify-center rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-700"
        >
          Continue shopping
        </router-link>
      </div>

      <div v-if="!orders.length" class="rounded-3xl border border-dashed border-gray-200 bg-white px-8 py-16 text-center shadow-sm">
        <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
          <svg class="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </div>
        <h2 class="mt-5 text-xl font-semibold text-gray-900">No orders yet</h2>
        <p class="mt-2 text-sm text-gray-500">Once you complete checkout, your products and order status will appear here.</p>
      </div>

      <div v-else class="space-y-6">
        <article
          v-for="order in orders"
          :key="order.id"
          class="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm"
        >
          <div class="border-b border-gray-100 px-6 py-5">
            <div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div class="flex flex-wrap items-center gap-3">
                  <h2 class="text-lg font-semibold text-gray-900">{{ order.orderNumber }}</h2>
                  <span
                    :class="[
                      'inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize',
                      statusClass(order.status)
                    ]"
                  >
                    {{ order.status }}
                  </span>
                </div>
                <p class="mt-2 text-sm text-gray-500">
                  Placed on {{ formatDate(order.createdAt) }} by {{ order.shippingInfo.fullName }}
                </p>
              </div>

              <div class="grid gap-3 text-sm text-gray-500 sm:grid-cols-2 lg:text-right">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.24em] text-gray-400">Total</p>
                  <p class="mt-1 text-base font-semibold text-gray-900">${{ Number(order.total).toFixed(2) }}</p>
                </div>
                <label class="block">
                  <span class="text-xs font-semibold uppercase tracking-[0.24em] text-gray-400">Update status</span>
                  <select
                    :value="order.status"
                    @change="setOrderStatus(order.id, $event.target.value)"
                    class="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none transition focus:border-gray-400"
                  >
                    <option v-for="status in statuses" :key="status" :value="status">
                      {{ capitalize(status) }}
                    </option>
                  </select>
                </label>
              </div>
            </div>
          </div>

          <div class="grid gap-6 px-6 py-6 lg:grid-cols-[minmax(0,1.2fr)_320px]">
            <div>
              <h3 class="text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">Products</h3>
              <div class="mt-4 space-y-3">
                <div
                  v-for="item in order.items"
                  :key="`${order.id}-${item.id}`"
                  class="flex items-center gap-4 rounded-2xl bg-gray-50 px-4 py-3"
                >
                  <div class="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
                    <img v-if="item.thumbnail" :src="item.thumbnail" :alt="item.title" class="h-full w-full object-cover" />
                    <span v-else class="text-xs font-medium text-gray-400">No image</span>
                  </div>

                  <div class="min-w-0 flex-1">
                    <p class="truncate text-sm font-semibold text-gray-900">{{ item.title }}</p>
                    <p class="mt-1 text-xs text-gray-400">Quantity: {{ item.quantity }}</p>
                    <p class="text-xs text-gray-400">Unit price: ${{ Number(item.price).toFixed(2) }}</p>
                  </div>

                  <p class="text-sm font-semibold text-gray-900">${{ (item.price * item.quantity).toFixed(2) }}</p>
                </div>
              </div>
            </div>

            <div class="rounded-2xl bg-gray-50 p-5">
              <h3 class="text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">Shipping details</h3>
              <div class="mt-4 space-y-2 text-sm text-gray-600">
                <p class="font-medium text-gray-900">{{ order.shippingInfo.fullName }}</p>
                <p>{{ order.shippingInfo.address }}</p>
                <p>{{ order.shippingInfo.city }}, {{ order.shippingInfo.postalCode }}</p>
                <p>{{ order.shippingInfo.email }}</p>
                <p>{{ order.shippingInfo.phone }}</p>
              </div>

              <div class="mt-5 border-t border-gray-200 pt-4 text-sm text-gray-500">
                <div class="flex justify-between">
                  <span>Subtotal</span>
                  <span>${{ Number(order.subTotal).toFixed(2) }}</span>
                </div>
                <div class="mt-2 flex justify-between">
                  <span>Shipping</span>
                  <span>${{ Number(order.shipping).toFixed(2) }}</span>
                </div>
                <div class="mt-2 flex justify-between">
                  <span>Tax</span>
                  <span>${{ Number(order.tax).toFixed(2) }}</span>
                </div>
                <div class="mt-3 flex justify-between border-t border-gray-200 pt-3 text-base font-semibold text-gray-900">
                  <span>Total</span>
                  <span>${{ Number(order.total).toFixed(2) }}</span>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useOrdersStore } from '@/stores/orders'

const ordersStore = useOrdersStore()

const statuses = ['pending', 'delivered', 'completed']
const orders = computed(() => ordersStore.orders)

const setOrderStatus = (orderId, status) => {
  ordersStore.updateOrderStatus(orderId, status)
}

const formatDate = (value) => {
  return new Date(value).toLocaleString()
}

const capitalize = (value) => {
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`
}

const statusClass = (status) => {
  if (status === 'completed') {
    return 'bg-emerald-100 text-emerald-700'
  }

  if (status === 'delivered') {
    return 'bg-blue-100 text-blue-700'
  }

  return 'bg-amber-100 text-amber-700'
}
</script>
