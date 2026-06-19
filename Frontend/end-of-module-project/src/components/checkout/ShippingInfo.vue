<template>
    <div class="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 class="mb-2 text-xl font-bold text-gray-900">Shipping information</h2>
        <p class="mb-6 text-sm text-gray-500">Enter the delivery details before confirming the order.</p>

        <form class="space-y-4">
            <div>
                <label class="mb-1 block font-medium text-gray-700">Full Name</label>
                <input v-model="shipping.fullName" type="text" class="w-full rounded-lg border px-4 py-2"
                    placeholder="Enter full name" />
                <p v-if="errors.fullName" class="text-red-500 text-sm">{{ errors.fullName }}</p>
            </div>

            <div>
                <label class="mb-1 block font-medium text-gray-700">Email</label>
                <input v-model="shipping.email" type="email" class="w-full rounded-lg border px-4 py-2"
                    placeholder="example@email.com" />
                <p v-if="errors.email" class="text-red-500 text-sm">{{ errors.email }}</p>
            </div>

            <div>
                <label class="mb-1 block font-medium text-gray-700">Phone Number</label>
                <input v-model="shipping.phone" type="text" class="w-full rounded-lg border px-4 py-2"
                    placeholder="012 345 678" />
                <p v-if="errors.phone" class="text-red-500 text-sm">{{ errors.phone }}</p>
            </div>

            <div>
                <label class="mb-1 block font-medium text-gray-700">Address</label>
                <input v-model="shipping.address" type="text" class="w-full rounded-lg border px-4 py-2"
                    placeholder="Street, house number" />
                <p v-if="errors.address" class="text-red-500 text-sm">{{ errors.address }}</p>
            </div>

            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="mb-1 block font-medium text-gray-700">City</label>
                    <input v-model="shipping.city" type="text" class="w-full rounded-lg border px-4 py-2"
                        placeholder="Phnom Penh" />
                    <p v-if="errors.city" class="text-red-500 text-sm">{{ errors.city }}</p>
                </div>

                <div>
                    <label class="mb-1 block font-medium text-gray-700">Postal Code</label>
                    <input v-model="shipping.postalCode" type="text" class="w-full rounded-lg border px-4 py-2"
                        placeholder="12000" />
                    <p v-if="errors.postalCode" class="text-red-500 text-sm">{{ errors.postalCode }}</p>
                </div>
            </div>

            <div class="flex justify-end pt-4">
                <button type="button" @click="handleNext()" class="rounded-lg bg-gray-900 px-6 py-2 text-white transition-colors hover:bg-gray-700">
                    Next
                </button>
            </div>
        </form>
    </div>
</template>
<script setup>
import { ref } from 'vue'

const emit = defineEmits(['next'])

const shipping = ref({
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: ''
})

const errors = ref({})

const validateForm = () => {
  errors.value = {}

  if (!shipping.value.fullName.trim()) {
    errors.value.fullName = 'Full name is required'
  }

  if (!shipping.value.email.trim()) {
    errors.value.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.value.email)) {
    errors.value.email = 'Enter a valid email'
  }

  if (!shipping.value.phone.trim()) {
    errors.value.phone = 'Phone number is required'
  } else if (!/^[0-9]{8,15}$/.test(shipping.value.phone)) {
    errors.value.phone = 'Enter a valid phone number'
  }

  if (!shipping.value.address.trim()) {
    errors.value.address = 'Address is required'
  }

  if (!shipping.value.city.trim()) {
    errors.value.city = 'City is required'
  }

  if (!shipping.value.postalCode.trim()) {
    errors.value.postalCode = 'Postal code is required'
  }

  return Object.keys(errors.value).length === 0
}

const handleNext = () => {
  if (validateForm()) {
    emit('next', shipping.value)
  }
}
</script>
