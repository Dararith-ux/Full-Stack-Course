<template>
  <div class="h-screen flex items-center justify-center bg-gradient-to-br from-purple-400 to-blue-500">
    <div class="bg-white rounded-lg shadow-2xl p-8">
      <h2 class="text-3xl font-bold mb-4 text-gray-800">Mouse Tracker</h2>
      <div class="text-6xl font-mono font-bold text-center">
        <span class="text-blue-600">X: {{ x }}</span>
        <br>
        <span class="text-purple-600">Y: {{ y }}</span>
      </div>
      <p class="text-sm text-gray-500 text-center mt-4">
        Move your mouse around the screen
      </p>
    </div>
    
    <!-- Visual cursor follower -->
    <div
      class="fixed w-8 h-8 bg-red-500 rounded-full pointer-events-none transform -translate-x-1/2 -translate-y-1/2 opacity-50"
      :style="{ left: x + 'px', top: y + 'px' }"
    ></div>
  </div>
</template>

<script setup>
import { useMouse } from '../composable/useMouse';

const { x, y } = useMouse();
</script>