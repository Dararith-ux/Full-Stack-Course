<template>
  <div class="min-h-screen bg-slate-100 text-black">
    <div class="mx-auto max-w-6xl px-4 py-6 sm:py-10 lg:px-8">
      <div class="mb-8 flex flex-col gap-5 rounded-none border-4 border-black bg-white px-4 py-6 text-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-7">
        <div>
          <p class="text-[10px] font-mono font-black uppercase tracking-[0.36em] text-gray-600">{{ t('common.yourOrder.orderHistory.history') }}</p>
          <h1 class="mt-3 text-2xl font-black uppercase tracking-tight text-black sm:text-4xl font-display">{{ t('common.yourOrder.orderHistory.yourOrders') }}</h1>
          <p class="mt-3 max-w-2xl text-sm font-medium text-black">{{ t('common.yourOrder.orderHistory.title') }}</p>
        </div>

        <router-link
          to="/products"
          class="inline-flex w-full items-center justify-center rounded-none border-2 border-black bg-black px-5 py-3 text-center text-sm font-black uppercase tracking-wider text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:w-auto cursor-pointer"
        >
          {{ t('common.yourOrder.orderHistory.continueShopping') }}
        </router-link>
      </div>

      <div v-if="!orders.length" class="rounded-none border-4 border-black bg-white px-5 py-12 text-center text-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:px-8 sm:py-16">
        <div class="mx-auto flex h-16 w-16 items-center justify-center border-2 border-black bg-accent rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <svg class="h-8 w-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </div>
        <h2 class="mt-5 text-xl font-black uppercase text-black font-display">No orders yet</h2>
        <p class="mt-2 text-sm font-medium text-black">Once you complete checkout, your products and order status will appear here.</p>
      </div>

      <div v-else class="space-y-6 sm:space-y-8">
        <article
          v-for="order in orders"
          :key="order.id"
          class="mb-6 overflow-hidden rounded-none border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:mb-8"
        >
          <div class="border-b-4 border-black bg-slate-50 px-4 py-5 text-black sm:px-7 sm:py-6">
            <div class="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-3">
                  <h2 class="break-all text-base font-black text-black font-mono sm:text-lg">{{ order.orderNumber }}</h2>
                  <span
                    :class="[
                      'inline-flex rounded-none border-2 border-black px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]',
                      statusClass(order.status)
                    ]"
                  >
                    {{ t(`common.yourOrder.status.${order.status}`) }}
                  </span>
                </div>
                <p class="mt-2 text-xs font-mono leading-relaxed text-gray-600">
                  {{  t(`common.yourOrder.date.placeOn`)}} {{ formatDate(order.createdAt) }} {{  t(`common.yourOrder.date.by`)}}  {{ order.shippingInfo.fullName }}
                </p>
              </div>

              <div class="grid gap-3 text-sm text-black sm:grid-cols-2 lg:min-w-[320px] lg:text-right">
                <div class="rounded-none border-2 border-black bg-white px-4 py-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-left">
                  <p class="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-gray-500">{{ t('common.yourOrder.total') }}</p>
                  <p class="mt-1 text-lg font-black font-mono text-black">${{ Number(order.total).toFixed(2) }}</p>
                </div>
                <label class="block rounded-none border-2 border-black bg-white px-4 py-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-left">
                  <span class="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-gray-500">{{ t('common.yourOrder.updateStatus') }}</span>
                  <select
                    :value="order.status"
                    @change="setOrderStatus(order.id, $event.target.value)"
                    class="mt-2 w-full border-2 border-black bg-accent px-3 py-2 text-sm font-mono font-bold text-black outline-none transition focus:bg-accent"
                  >
                    <option v-for="status in statuses" :key="status" :value="status">
                      {{ t(`common.yourOrder.status.${status}`) }}
                    </option>
                  </select>
                </label>
              </div>
            </div>
          </div>

          <div class="grid gap-6 px-4 py-5 sm:px-7 sm:py-6 lg:grid-cols-[minmax(0,1.2fr)_320px]">
            <div class="min-w-0">
              <div class="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h3 class="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-gray-500">{{ t('common.nav.products') }}</h3>
                <span class="w-fit rounded-none border-2 border-black bg-accent px-3 py-1 text-xs font-mono font-bold text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">{{ order.items.length }} {{ t('common.yourOrder.item') }}</span>
              </div>
              <div class="space-y-3">
                <div
                  v-for="item in order.items"
                  :key="`${order.id}-${item.id}`"
                  class="mb-3 flex flex-col gap-4 rounded-none border-2 border-black bg-white px-4 py-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] sm:flex-row sm:items-center animate-fade-in"
                >
                  <div class="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-none border-2 border-black bg-white">
                    <img v-if="item.thumbnail" :src="item.thumbnail" :alt="item.title" class="h-full w-full object-cover" />
                    <span v-else class="text-xs font-mono font-medium text-gray-400">No image</span>
                  </div>

                  <div class="min-w-0 flex-1">
                    <p class="break-words text-sm font-black uppercase text-black font-display sm:truncate">{{ item.title }}</p>
                    <div class="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-gray-500">
                      <p>{{ t('common.yourOrder.orderedProduct.quantity') }}: {{ item.quantity }}</p>
                      <p>{{ t('common.yourOrder.orderedProduct.unitPrice') }}: ${{ Number(item.price).toFixed(2) }}</p>
                    </div>
                  </div>

                  <p class="w-fit rounded-none border-2 border-black bg-accent px-3 py-1.5 text-sm font-bold font-mono text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] sm:ml-auto">${{ (item.price * item.quantity).toFixed(2) }}</p>
                </div>
              </div>
            </div>

            <div class="rounded-none border-4 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-black">
              <h3 class="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-gray-500">{{ t('common.yourOrder.shippingInfo.shippingDetail') }}</h3>
              <div class="mt-4 space-y-2 break-words text-sm font-mono font-medium text-black">
                <p class="font-bold uppercase text-black font-sans">{{ order.shippingInfo.fullName }}</p>
                <p>{{ order.shippingInfo.address }}</p>
                <p>{{ order.shippingInfo.city }}, {{ order.shippingInfo.postalCode }}</p>
                <p>{{ order.shippingInfo.email }}</p>
                <p>{{ order.shippingInfo.phone }}</p>
              </div>

              <div class="mt-5 border-t-2 border-black pt-4 text-sm text-black font-medium">
                <div class="flex justify-between items-center">
                  <span class="font-mono text-xs uppercase tracking-wider text-gray-600">{{ t('common.yourOrder.shippingInfo.subTotal') }}</span>
                  <span class="font-bold font-mono text-black">${{ Number(order.subTotal).toFixed(2) }}</span>
                </div>
                <div class="mt-2 flex justify-between items-center">
                  <span class="font-mono text-xs uppercase tracking-wider text-gray-600">{{ t('common.yourOrder.shippingInfo.shippingFee') }}</span>
                  <span class="font-bold font-mono text-black">${{ Number(order.shipping).toFixed(2) }}</span>
                </div>
                <div class="mt-2 flex justify-between items-center">
                  <span class="font-mono text-xs uppercase tracking-wider text-gray-600">{{ t('common.yourOrder.shippingInfo.tax') }}</span>
                  <span class="font-bold font-mono text-black">${{ Number(order.tax).toFixed(2) }}</span>
                </div>
                <div class="mt-3 flex justify-between items-center border-t-2 border-black pt-3 text-base font-black uppercase text-black font-display">
                  <span>{{ t('common.yourOrder.shippingInfo.total') }}</span>
                  <span class="font-mono text-lg font-black text-black bg-accent px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">${{ Number(order.total).toFixed(2) }}</span>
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
import { useI18n } from 'vue-i18n'
const ordersStore = useOrdersStore()
const {t} = useI18n()
const statuses = ['pending', 'delivered', 'completed']
const orders = computed(() => ordersStore.orders)

const setOrderStatus = (orderId, status) => {
  ordersStore.updateOrderStatus(orderId, status)
}

const formatDate = (value) => {
  return new Date(value).toLocaleString()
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
