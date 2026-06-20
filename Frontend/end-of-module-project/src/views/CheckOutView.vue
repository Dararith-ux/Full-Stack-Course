<template>
  <div class="min-h-screen bg-gray-50">
    <div
      v-if="cart.length === 0"
      class="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center"
    >
      <div class="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
        <svg class="h-10 w-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
          />
        </svg>
      </div>
      <h2 class="text-xl font-semibold text-gray-800">Your cart is empty</h2>
      <p class="max-w-xs text-sm text-gray-500">Add some items to your cart before proceeding to checkout.</p>
      <button
        @click="goShopping"
        class="mt-2 rounded-lg bg-gray-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-700"
      >
        Continue shopping
      </button>
    </div>

    <div v-else class="mx-auto max-w-4xl px-4 py-10 lg:px-8">
      <div class="mb-8">
        <h1 class="text-2xl font-semibold tracking-tight text-gray-900">Checkout</h1>
        <p class="mt-1 text-sm text-gray-500">Order summary before confirming your purchase.</p>
      </div>

      <div class="mb-10 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
        <div class="flex items-center justify-between gap-3">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-[0.24em] text-gray-400">Checkout progress</p>
            <h2 class="mt-1 text-sm font-semibold text-gray-900">Complete shipping and review</h2>
          </div>
          <div class="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
            Step {{ currentStep }} of {{ steps.length }}
          </div>
        </div>

        <div class="mt-5 grid gap-3 md:grid-cols-3">
          <div
            v-for="(label, i) in steps"
            :key="label"
            :class="[
              'relative overflow-hidden rounded-xl border px-4 py-4 transition-all duration-200',
              currentStep === i + 1
                ? 'border-gray-900 bg-gray-900 text-white shadow-lg shadow-gray-200'
                : currentStep > i + 1
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-gray-200 bg-gray-50 text-gray-500'
            ]"
          >
            <div class="flex items-start gap-3">
              <div
                :class="[
                  'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors',
                  currentStep === i + 1
                    ? 'bg-white/15 text-white ring-1 ring-white/20'
                    : currentStep > i + 1
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-gray-400 ring-1 ring-gray-200'
                ]"
              >
                <svg v-if="currentStep > i + 1" class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                </svg>
                <span v-else>{{ i + 1 }}</span>
              </div>

              <div class="min-w-0">
                <p
                  :class="[
                    'text-[11px] font-semibold uppercase tracking-[0.22em]',
                    currentStep === i + 1
                      ? 'text-white/65'
                      : currentStep > i + 1
                      ? 'text-emerald-700'
                      : 'text-gray-400'
                  ]"
                >
                  {{ currentStep > i + 1 ? 'Completed' : currentStep === i + 1 ? 'Current step' : 'Pending' }}
                </p>
                <p
                  :class="[
                    'mt-1 text-sm font-semibold',
                    currentStep === i + 1
                      ? 'text-white'
                      : currentStep > i + 1
                      ? 'text-emerald-900'
                      : 'text-gray-600'
                  ]"
                >
                  {{ label }}
                </p>
              </div>
            </div>

            <div
              v-if="currentStep === i + 1"
              class="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-white/0 via-white/70 to-white/0"
            />
          </div>
        </div>
      </div>
      <div class="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
        <ShippingInfo v-if="currentStep ==1" @next="handleShippingNext" />
        <PaymentInfo v-if="currentStep == 2" @next="handlePaymentNext" @previous="currentStep--" />
        <div class="flex max-h-[70vh] min-h-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:max-h-[calc(100vh-8rem)]">
          <div class="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 class="text-base font-semibold text-gray-900">Order summary</h2>
              <p class="mt-1 text-sm text-gray-500">{{ itemCount }} item<span v-if="itemCount !== 1">s</span> in your cart.</p>
            </div>
            <button
              @click="openConfirmation"
              :disabled="!shippingInfo"
              class="rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm order
            </button>
          </div>

          <div
            v-if="shippingInfo"
            class="mb-6 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-600"
          >
            <p class="font-medium text-gray-900">{{ shippingInfo.fullName }}</p>
            <p>{{ shippingInfo.address }}</p>
            <p>{{ shippingInfo.city }}, {{ shippingInfo.postalCode }}</p>
            <p class="mt-1 text-xs text-gray-400">{{ shippingInfo.email }} · {{ shippingInfo.phone }}</p>
          </div>

          <div v-else class="mb-6 rounded-xl border border-dashed border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-400">
            Complete the shipping form to continue to the order confirmation step.
          </div>

          <div class="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
            <div
              v-for="item in cart"
              :key="item.id"
              class="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3"
            >
              <div class="relative shrink-0">
                <div class="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg bg-white">
                  <img
                    v-if="item.thumbnail"
                    :src="item.thumbnail"
                    :alt="item.title"
                    class="h-full w-full object-cover"
                  />
                  <span v-else class="text-sm font-medium text-gray-400">No image</span>
                </div>
                <span
                  class="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gray-800 text-[10px] font-bold text-white"
                >
                  {{ item.quantity }}
                </span>
              </div>

              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-medium text-gray-900">{{ item.title }}</p>
                <p class="text-xs text-gray-400">Unit price: ${{ Number(item.price).toFixed(2) }}</p>
              </div>

              <p class="text-sm font-semibold text-gray-900">${{ (item.price * item.quantity).toFixed(2) }}</p>
            </div>
          </div>

          <div class="mt-6 border-t border-gray-100 pt-4 text-sm text-gray-500">
            <div class="flex justify-between">
              <span>Subtotal</span>
              <span>${{ cartStore.subTotal.toFixed(2) }}</span>
            </div>
            <div class="mt-2 flex justify-between">
              <span>Shipping</span>
              <span>${{ cartStore.shipping.toFixed(2) }}</span>
            </div>
            <div class="mt-2 flex justify-between">
              <span>Tax</span>
              <span>${{ cartStore.tax.toFixed(2) }}</span>
            </div>
            <div class="mt-3 flex justify-between border-t border-gray-100 pt-3 text-base font-semibold text-gray-900">
              <span>Total</span>
              <span>${{ cartStore.total.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Transition name="fade">
      <div
        v-if="showConfirmation"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        @click.self="closeConfirmation"
      >
        <div class="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl">
          <div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
            <svg class="h-8 w-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h2 class="mb-2 text-xl font-semibold text-gray-900">Order confirmed!</h2>
          <p class="mb-1 text-sm text-gray-500">
            Thank you<span v-if="shippingInfo">, <span class="font-medium text-gray-700">{{ shippingInfo.fullName }}</span></span>.
          </p>
          <p class="mb-6 text-sm text-gray-500">
            <span v-if="shippingInfo">
              A confirmation has been sent to <span class="font-medium text-gray-700">{{ shippingInfo.email }}</span>.
            </span>
            <span v-else>Your order has been placed successfully.</span>
          </p>

          <div class="mb-6 rounded-xl bg-gray-50 px-4 py-3">
            <p class="mb-1 text-xs text-gray-400">Order number</p>
            <p class="font-mono text-base font-semibold text-gray-800">#{{ orderNumber }}</p>
          </div>

          <div class="mb-6 space-y-2 text-left">
            <div v-for="item in confirmedOrder?.items ?? []" :key="item.id" class="flex justify-between text-sm text-gray-600">
              <span>{{ item.title }} × {{ item.quantity }}</span>
              <span>${{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
            <div class="flex justify-between border-t border-gray-100 pt-2 text-sm font-semibold text-gray-900">
              <span>Total charged</span>
              <span>${{ Number(confirmedOrder?.total ?? 0).toFixed(2) }}</span>
            </div>
          </div>

          <button
            @click="closeConfirmation"
            class="w-full rounded-xl bg-gray-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-700"
          >
            Done
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useOrdersStore } from '@/stores/orders'
import ShippingInfo from '@/components/checkout/ShippingInfo.vue'
import PaymentInfo from '@/components/checkout/PaymentInfo.vue'
const router = useRouter()
const cartStore = useCartStore()
const ordersStore = useOrdersStore()

const steps = ['Shipping', 'Payment', 'Summary', 'Confirmation']
const currentStep = ref(1)
const showConfirmation = ref(false)
const orderNumber = ref(`ORD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`)
const shippingInfo = ref(null)
const paymentInfo = ref(null)
const confirmedOrder = ref(null)
const cart = computed(() => cartStore.cartItems)
const itemCount = computed(() => cartStore.itemCount)

const handleShippingNext = (payload) => {
  shippingInfo.value = payload
  currentStep.value = 2
}

const handlePaymentNext = (payload) => {
  paymentInfo.value = payload
  currentStep.value = 3
}

const openConfirmation = () => {
  if (!shippingInfo.value || !paymentInfo.value) return

  const items = cart.value.map((item) => ({
    id: item.id,
    title: item.title,
    price: item.price,
    quantity: item.quantity,
    thumbnail: item.thumbnail,
  }))

  confirmedOrder.value = {
    id: `order-${Date.now()}`,
    orderNumber: `#${orderNumber.value}`,
    createdAt: new Date().toISOString(),
    status: 'pending',
    items,
    shippingInfo: { ...shippingInfo.value },
    paymentInfo: { ...paymentInfo.value },
    subTotal: cartStore.subTotal,
    shipping: cartStore.shipping,
    tax: cartStore.tax,
    total: cartStore.total,
  }

  ordersStore.addOrder(confirmedOrder.value)
  cartStore.clearCart()
  currentStep.value = 4
  showConfirmation.value = true
}

const closeConfirmation = () => {
  showConfirmation.value = false
  router.push('/your-orders')
}

const goShopping = () => {
  router.push('/')
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
