<template>
  <div class="max-w-2xl mx-auto p-6 bg-white border-4 border-black rounded-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-black">
    <h2 class="text-2xl font-black uppercase text-black font-display mb-6">{{ t('common.checkoutPage.step2.paymentInfo') }} </h2>

    <form class="space-y-4">
      <div>
        <label class="block mb-1.5 text-xs font-mono font-bold uppercase text-black">{{ t('common.checkoutPage.step2.cardNumber') }} </label>
        <input
          v-model="payment.cardNumber"
          type="text"
          maxlength="16"
          class="w-full border-2 border-black rounded-none bg-white text-black px-4 py-2 text-sm font-mono focus:outline-none focus:bg-accent/10"
          placeholder="1234567812345678"
        />
        <p v-if="errors.cardNumber" class="text-red-600 text-xs font-mono font-bold mt-1">
          {{ errors.cardNumber }}
        </p>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block mb-1.5 text-xs font-mono font-bold uppercase text-black">{{ t('common.checkoutPage.step2.expiryDate') }} </label>
          <input
            v-model="payment.expiryDate"
            type="text"
            maxlength="5"
            class="w-full border-2 border-black rounded-none bg-white text-black px-4 py-2 text-sm font-mono focus:outline-none focus:bg-accent/10"
            placeholder="MM/YY"
          />
          <p v-if="errors.expiryDate" class="text-red-600 text-xs font-mono font-bold mt-1">
            {{ errors.expiryDate }}
          </p>
        </div>

        <div>
          <label class="block mb-1.5 text-xs font-mono font-bold uppercase text-black">CVV</label>
          <input
            v-model="payment.cvv"
            type="password"
            maxlength="3"
            class="w-full border-2 border-black rounded-none bg-white text-black px-4 py-2 text-sm font-mono focus:outline-none focus:bg-accent/10"
            placeholder="123"
          />
          <p v-if="errors.cvv" class="text-red-600 text-xs font-mono font-bold mt-1">
            {{ errors.cvv }}
          </p>
        </div>
      </div>

      <div>
        <label class="block mb-1.5 text-xs font-mono font-bold uppercase text-black">{{ t('common.checkoutPage.step2.cardholderName') }} </label>
        <input
          v-model="payment.cardholderName"
          type="text"
          class="w-full border-2 border-black rounded-none bg-white text-black px-4 py-2 text-sm font-mono focus:outline-none focus:bg-accent/10"
          placeholder="Enter cardholder name"
        />
        <p v-if="errors.cardholderName" class="text-red-600 text-xs font-mono font-bold mt-1">
          {{ errors.cardholderName }}
        </p>
      </div>

      <div class="flex justify-between pt-4">
        <button
          type="button"
          @click="emit('previous')"
          class="border-2 border-black bg-white text-black font-black uppercase px-6 py-2.5 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
        >
          {{t('common.checkoutPage.previous')}}
        </button>

        <button
          type="button"
          @click="handleNext"
          class="border-2 border-black bg-black text-white hover:bg-accent hover:text-black font-black uppercase px-6 py-2.5 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer"
        >
          {{t('common.checkoutPage.next')}}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  initialData: {
    type: Object,
    default: () => null,
  },
})

const emit = defineEmits(['next', 'previous'])
const payment = ref({
  cardNumber: '',
  expiryDate: '',
  cvv: '',
  cardholderName: ''
})
const { t } = useI18n()
const errors = ref({})

watch(
  () => props.initialData,
  (value) => {
    payment.value = {
      cardNumber: value?.cardNumber ?? '',
      expiryDate: value?.expiryDate ?? '',
      cvv: value?.cvv ?? '',
      cardholderName: value?.cardholderName ?? '',
    }
  },
  { immediate: true }
)

const validateForm = () => {
  errors.value = {}

  if (!payment.value.cardNumber.trim()) {
    errors.value.cardNumber = 'Card number is required'
  } else if (!/^[0-9]{16}$/.test(payment.value.cardNumber)) {
    errors.value.cardNumber = 'Card number must be 16 digits'
  }

  if (!payment.value.expiryDate.trim()) {
    errors.value.expiryDate = 'Expiry date is required'
  } else if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(payment.value.expiryDate)) {
    errors.value.expiryDate = 'Expiry date must be in MM/YY format'
  }

  if (!payment.value.cvv.trim()) {
    errors.value.cvv = 'CVV is required'
  } else if (!/^[0-9]{3}$/.test(payment.value.cvv)) {
    errors.value.cvv = 'CVV must be 3 digits'
  }

  if (!payment.value.cardholderName.trim()) {
    errors.value.cardholderName = 'Cardholder name is required'
  }

  return Object.keys(errors.value).length === 0
}

const handleNext = () => {
  if (validateForm()) {
    emit('next', { ...payment.value })
  }
}
</script>
