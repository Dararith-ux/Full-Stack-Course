<template>
  <div class="min-h-screen bg-slate-100 text-black">
    <div v-if="cart.length === 0"
      class="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center bg-white">
      <div
        class="flex h-20 w-20 items-center justify-center border-2 border-black rounded-none bg-accent shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <svg class="h-10 w-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
        </svg>
      </div>
      <h2 class="text-2xl font-black uppercase text-black font-display">{{ t('common.emptyCart.title') }}</h2>
      <p class="max-w-xs text-sm font-medium text-black">{{ t('common.emptyCart.subtitle') }}</p>
      <button @click="goShopping"
        class="mt-4 border-2 border-black bg-black text-white hover:bg-accent hover:text-black font-black uppercase tracking-wider px-6 py-2.5 text-sm rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
        {{ t('common.emptyCart.continueShopping') }}
      </button>
    </div>

    <div v-else class="mx-auto max-w-4xl px-4 py-10 lg:px-8">
      <div class="mb-8">
        <h1 class="text-3xl font-black uppercase tracking-tight text-black font-display">{{ t('common.checkoutPage.checkout') }}</h1>
        <p class="mt-1 text-sm font-mono text-gray-600">{{ t('common.checkoutPage.subtitle') }}</p>
      </div>

      <div
        class="mb-10 border-4 border-black bg-white p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:p-5 text-black rounded-none">
        <div class="flex items-center justify-between gap-3">
          <div>
            <p class="text-[10px] font-mono font-black uppercase tracking-[0.24em] text-gray-600">{{ t('common.checkoutPage.checkoutProgress') }}</p>
            <h2 class="mt-1 text-sm font-black uppercase text-black">{{ t('common.checkoutPage.subtitle') }}</h2>
          </div>
          <div
            class="border-2 border-black bg-accent px-3 py-1 text-xs font-mono font-bold text-black rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            Step {{ currentStep }} of {{ steps.length }}
          </div>
        </div>

        <div class="mt-5 grid gap-3 md:grid-cols-3">
          <div v-for="(label, i) in steps" :key="label" :class="[
            'relative overflow-hidden rounded-none border-2 px-4 py-4 transition-all duration-200',
            currentStep === i + 1
              ? 'border-black bg-black text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
              : currentStep > i + 1
                ? 'border-black bg-accent text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                : 'border-black bg-white text-gray-400'
          ]">
            <div class="flex items-start gap-3">
              <div :class="[
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-none text-sm font-semibold transition-colors',
                currentStep === i + 1
                  ? 'bg-white/20 text-white border border-white font-mono'
                  : currentStep > i + 1
                    ? 'bg-black text-white border border-black'
                    : 'bg-white text-gray-400 border border-gray-200'
              ]">
                <svg v-if="currentStep > i + 1" class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                </svg>
                <span v-else class="font-mono font-bold">{{ i + 1 }}</span>
              </div>

              <div class="min-w-0">
                <p :class="[
                  'text-[9px] font-mono uppercase tracking-[0.22em]',
                  currentStep === i + 1
                    ? 'text-white/80'
                    : currentStep > i + 1
                      ? 'text-black font-bold'
                      : 'text-gray-400'
                ]">
                  {{ currentStep > i + 1 ? t('common.checkoutPage.completed') : currentStep === i + 1 ? t('common.checkoutPage.currentStep') : t('common.checkoutPage.pending') }}
                </p>
                <p :class="[
                  'mt-1 text-sm font-black uppercase',
                  currentStep === i + 1
                    ? 'text-white'
                    : currentStep > i + 1
                      ? 'text-black'
                      : 'text-gray-500'
                ]">
                  {{ t(`common.checkoutPage.label.${label}`) }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
        <ShippingInfo v-if="currentStep == 1" :initial-data="shippingInfo" @next="handleShippingNext" />
        <PaymentInfo v-if="currentStep == 2" :initial-data="paymentInfo" @next="handlePaymentNext" @previous="currentStep--" />
        <div
          class="flex max-h-[70vh] min-h-0 flex-col overflow-hidden rounded-none border-4 border-black bg-white p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] lg:max-h-[calc(100vh-8rem)] text-black">
          <div class="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 class="text-lg font-black uppercase text-black font-display">{{ t('common.checkoutPage.step3.orderSummary') }}</h2>
              <p class="mt-1 text-xs font-mono text-gray-600">{{ itemCount }} 
                {{ t('common.checkoutPage.step3.itemsInCart') }}</p>
            </div>
            <button @click="openConfirmation" :disabled="!shippingInfo"
              class="border-2 border-black bg-accent text-black hover:bg-black hover:text-white font-black uppercase tracking-wider px-5 py-2.5 text-sm rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 disabled:-translate-x-0 disabled:-translate-y-0 disabled:shadow-none">
              {{ t('common.checkoutPage.step3.confirmOrder') }}
            </button>
          </div>

          <div v-if="shippingInfo"
            class="mb-6 border-2 border-black bg-accent/10 px-4 py-3 text-sm text-black rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-mono">
            <p class="font-bold text-black uppercase">{{ shippingInfo.fullName }}</p>
            <p>{{ shippingInfo.address }}</p>
            <p>{{ shippingInfo.city }}, {{ shippingInfo.postalCode }}</p>
            <p class="mt-1 text-xs text-gray-500 font-sans font-bold">{{ shippingInfo.email }} · {{ shippingInfo.phone
              }}</p>
          </div>

          <div v-else
            class="mb-6 border-2 border-dashed border-black bg-white px-4 py-3 text-sm text-gray-500 rounded-none font-mono">
            {{ t('common.checkoutPage.step3.completionHandler') }}
          </div>

          <div class="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
            <div v-for="item in cart" :key="item.id"
              class="flex items-center gap-3 border-2 border-black bg-white px-4 py-3 rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <div class="relative shrink-0">
                <div
                  class="flex h-12 w-12 items-center justify-center overflow-hidden rounded-none border border-black bg-white">
                  <img v-if="item.thumbnail" :src="item.thumbnail" :alt="item.title"
                    class="h-full w-full object-cover" />
                  <span v-else class="text-xs font-mono font-medium text-gray-400">No image</span>
                </div>
                <span
                  class="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center border border-black bg-accent text-[10px] font-mono font-bold text-black rounded-none shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                  {{ item.quantity }}
                </span>
              </div>

              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-black uppercase text-black font-display">{{ item.title }}</p>
                <p class="text-xs font-mono text-gray-500">{{ t('common.checkoutPage.step3.unitPrice') }}: ${{ Number(item.price).toFixed(2) }}</p>
              </div>

              <p
                class="text-sm font-bold text-black font-mono bg-accent/25 px-2 py-0.5 border border-black rounded-none">
                ${{ (item.price * item.quantity).toFixed(2) }}</p>
            </div>
          </div>

          <div class="mt-6 border-t-2 border-black pt-4 text-sm text-black font-medium">
            <div class="flex justify-between items-center">
              <span class="font-mono text-xs uppercase tracking-wider text-gray-600">{{ t('common.checkoutPage.step3.subTotal') }}</span>
              <span class="font-bold font-mono">${{ cartStore.subTotal.toFixed(2) }}</span>
            </div>
            <div class="mt-2 flex justify-between items-center">
              <span class="font-mono text-xs uppercase tracking-wider text-gray-600">{{ t('common.checkoutPage.step3.shippingFee') }}</span>
              <span class="font-bold font-mono">${{ cartStore.shipping.toFixed(2) }}</span>
            </div>
            <div class="mt-2 flex justify-between items-center">
              <span class="font-mono text-xs uppercase tracking-wider text-gray-600">{{ t('common.checkoutPage.step3.tax') }}</span>
              <span class="font-bold font-mono">${{ cartStore.tax.toFixed(2) }}</span>
            </div>
            <div
              class="mt-3 flex justify-between items-center border-t-2 border-black pt-3 text-base font-black uppercase text-black font-display">
              <span>{{ t('common.checkoutPage.step3.total') }}</span>
              <span
                class="font-mono text-lg font-black text-black bg-accent px-2 py-0.5 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">${{
                  cartStore.total.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Transition name="fade">
      <div v-if="showConfirmation" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        @click.self="closeConfirmation">
        <div
          class="w-full max-w-md border-4 border-black bg-white p-8 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black rounded-none">
          <div
            class="mx-auto mb-5 flex h-16 w-16 items-center justify-center border-2 border-black bg-accent shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-none">
            <svg class="h-8 w-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h2 class="mb-2 text-2xl font-black uppercase text-black font-display">Order confirmed!</h2>
          <p class="mb-1 text-sm font-medium text-black">
            Thank you<span v-if="shippingInfo">, <span class="font-black text-black underline">{{ shippingInfo.fullName
                }}</span></span>.
          </p>
          <p class="mb-6 text-xs text-gray-600 font-mono">
            <span v-if="shippingInfo">
              A confirmation has been sent to {{ shippingInfo.email }}.
            </span>
            <span v-else>Your order has been placed successfully.</span>
          </p>

          <div
            class="mb-6 border-2 border-black bg-accent/20 px-4 py-3 rounded-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <p class="mb-1 text-[10px] font-mono font-bold uppercase tracking-wider text-gray-600">Order number</p>
            <p class="font-mono text-base font-black text-black">#{{ orderNumber }}</p>
          </div>

          <div class="mb-6 space-y-2 text-left border-t border-dashed border-black pt-4">
            <div v-for="item in confirmedOrder?.items ?? []" :key="item.id"
              class="flex justify-between text-xs font-mono text-gray-700">
              <span>{{ item.title }} × {{ item.quantity }}</span>
              <span class="font-bold">${{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
            <div
              class="flex justify-between border-t-2 border-black pt-2 text-sm font-black uppercase text-black font-display">
              <span>Total charged</span>
              <span>${{ Number(confirmedOrder?.total ?? 0).toFixed(2) }}</span>
            </div>
          </div>

          <button @click="closeConfirmation"
            class="w-full border-2 border-black bg-black text-white hover:bg-accent hover:text-black font-black uppercase tracking-wider py-3 text-sm rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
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
import { useI18n } from 'vue-i18n'
import PaymentInfo from '@/components/checkout/PaymentInfo.vue'
const router = useRouter()
const cartStore = useCartStore()
const ordersStore = useOrdersStore()
const { t } = useI18n()
const steps = ['shipping', 'payment', 'summary', 'confirmation']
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
