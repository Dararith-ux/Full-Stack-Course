<template>
    <div class="rounded-none border-4 border-black bg-white p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-black">
        <h2 class="mb-2 text-2xl font-black uppercase text-black font-display">Shipping information</h2>
        <p class="mb-6 text-xs font-mono text-gray-600">Enter the delivery details before confirming the order.</p>

        <form class="space-y-4">
            <div>
                <label class="mb-1.5 block text-xs font-mono font-bold uppercase text-black">Full Name</label>
                <input v-model="shipping.fullName" type="text" class="w-full rounded-none border-2 border-black bg-white px-4 py-2 text-sm font-mono focus:outline-none focus:bg-accent/10 text-black"
                    placeholder="Enter full name" />
                <p v-if="errors.fullName" class="text-red-600 text-xs font-mono font-bold mt-1">{{ errors.fullName }}</p>
            </div>

            <div>
                <label class="mb-1.5 block text-xs font-mono font-bold uppercase text-black">Email</label>
                <input v-model="shipping.email" type="email" class="w-full rounded-none border-2 border-black bg-white px-4 py-2 text-sm font-mono focus:outline-none focus:bg-accent/10 text-black"
                    placeholder="example@email.com" />
                <p v-if="errors.email" class="text-red-600 text-xs font-mono font-bold mt-1">{{ errors.email }}</p>
            </div>

            <div>
                <label class="mb-1.5 block text-xs font-mono font-bold uppercase text-black">Phone Number</label>
                <input v-model="shipping.phone" type="text" class="w-full rounded-none border-2 border-black bg-white px-4 py-2 text-sm font-mono focus:outline-none focus:bg-accent/10 text-black"
                    placeholder="012 345 678" />
                <p v-if="errors.phone" class="text-red-600 text-xs font-mono font-bold mt-1">{{ errors.phone }}</p>
            </div>

            <div>
                <label class="mb-1.5 block text-xs font-mono font-bold uppercase text-black">Address</label>
                <input v-model="shipping.address" type="text" class="w-full rounded-none border-2 border-black bg-white px-4 py-2 text-sm font-mono focus:outline-none focus:bg-accent/10 text-black"
                    placeholder="Street, house number" />
                <p v-if="errors.address" class="text-red-600 text-xs font-mono font-bold mt-1">{{ errors.address }}</p>
            </div>

            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="mb-1.5 block text-xs font-mono font-bold uppercase text-black">City</label>
                    <input v-model="shipping.city" type="text" class="w-full rounded-none border-2 border-black bg-white px-4 py-2 text-sm font-mono focus:outline-none focus:bg-accent/10 text-black"
                        placeholder="Phnom Penh" />
                    <p v-if="errors.city" class="text-red-600 text-xs font-mono font-bold mt-1">{{ errors.city }}</p>
                </div>

                <div>
                    <label class="mb-1.5 block text-xs font-mono font-bold uppercase text-black">Postal Code</label>
                    <input v-model="shipping.postalCode" type="text" class="w-full rounded-none border-2 border-black bg-white px-4 py-2 text-sm font-mono focus:outline-none focus:bg-accent/10 text-black"
                        placeholder="12000" />
                    <p v-if="errors.postalCode" class="text-red-600 text-xs font-mono font-bold mt-1">{{ errors.postalCode }}</p>
                </div>
            </div>

            <div class="flex justify-end pt-4">
                <button type="button" @click="handleNext()" class="border-2 border-black bg-black text-white hover:bg-accent hover:text-black font-black uppercase px-6 py-2.5 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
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
