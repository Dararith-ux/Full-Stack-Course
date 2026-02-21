<template>
  <div class="p-8 max-w-md mx-auto">
    <h2 class="text-2xl font-bold mb-4">Counter Demo</h2>
    
    <div class="bg-white rounded-lg shadow-lg p-6">
      <p class="text-4xl font-bold text-center mb-4">{{ count }}</p>
      
      <div class="flex gap-2 justify-center">
        <button
          @click="decrement"
          :disabled="isAtMin"
          class="px-4 py-2 bg-red-500 text-white rounded disabled:bg-gray-300"
        >
          -
        </button>
        
        <button
          @click="reset"
          class="px-4 py-2 bg-gray-500 text-white rounded"
        >
          Reset
        </button>
        
        <button
          @click="increment"
          :disabled="isAtMax"
          class="px-4 py-2 bg-green-500 text-white rounded disabled:bg-gray-300"
        >
          +
        </button>
      </div>
      
      <p class="text-sm text-gray-500 text-center mt-4">
        Range: 0 to 10
      </p>
    </div>
  </div>
</template>

<script setup>
import { useCounter } from '../composition/useCounter';

const { count, increment, decrement, reset, isAtMax, isAtMin } = useCounter(0, {
  min: 0,
  max: 10
});
</script>