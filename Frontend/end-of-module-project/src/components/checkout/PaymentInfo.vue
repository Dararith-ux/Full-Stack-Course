<template>
  <div class="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow">
    <h2 class="text-2xl font-bold mb-6">Payment Information</h2>

    <form class="space-y-4">
      <div>
        <label class="block mb-1 font-medium">Card Number</label>
        <input
          v-model="payment.cardNumber"
          type="text"
          maxlength="16"
          class="w-full border rounded-lg px-4 py-2"
          placeholder="1234567812345678"
        />
        <p v-if="errors.cardNumber" class="text-red-500 text-sm">
          {{ errors.cardNumber }}
        </p>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block mb-1 font-medium">Expiry Date</label>
          <input
            v-model="payment.expiryDate"
            type="text"
            maxlength="5"
            class="w-full border rounded-lg px-4 py-2"
            placeholder="MM/YY"
          />
          <p v-if="errors.expiryDate" class="text-red-500 text-sm">
            {{ errors.expiryDate }}
          </p>
        </div>

        <div>
          <label class="block mb-1 font-medium">CVV</label>
          <input
            v-model="payment.cvv"
            type="password"
            maxlength="3"
            class="w-full border rounded-lg px-4 py-2"
            placeholder="123"
          />
          <p v-if="errors.cvv" class="text-red-500 text-sm">
            {{ errors.cvv }}
          </p>
        </div>
      </div>

      <div>
        <label class="block mb-1 font-medium">Cardholder Name</label>
        <input
          v-model="payment.cardholderName"
          type="text"
          class="w-full border rounded-lg px-4 py-2"
          placeholder="Enter cardholder name"
        />
        <p v-if="errors.cardholderName" class="text-red-500 text-sm">
          {{ errors.cardholderName }}
        </p>
      </div>

      <div class="flex justify-between pt-4">
        <button
          type="button"
          @click="emit('previous')"
          class="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg"
        >
          Previous
        </button>

        <button
          type="button"
          @click="handleNext"
          class="bg-indigo-600 text-white px-6 py-2 rounded-lg"
        >
          Next
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['next', 'previous'])

const payment = ref({
  cardNumber: '',
  expiryDate: '',
  cvv: '',
  cardholderName: ''
})

const errors = ref({})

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
    emit('next', payment.value)
  }
}
</script>