<template>
    <div class="bg-gradient-to-br from-sky-400 to-blue-600 rounded-2xl p-6 w-72 shadow-lg text-white">
 
    <!-- Location -->
    <div class="text-center mb-4">
      <p class="text-sm font-medium text-sky-100 tracking-wide uppercase">📍 Phnom Penh, KH</p>
    </div>
 
    <!-- Main Temp -->
    <div class="flex flex-col items-center mb-6">
      <span class="text-7xl mb-1">☀️</span>
      <p class="text-6xl font-bold tracking-tight">32°C</p>
      <p class="text-sky-100 text-base mt-1">Clear Sky</p>
    </div>
 
    <!-- Divider -->
    <div class="border-t border-white/20 mb-4"></div>
 
    <!-- Stats -->
    <div class="flex flex-col gap-2.5 text-sm">
      <div class="flex items-center justify-between">
        <span class="flex items-center gap-2 text-sky-100">💧 Humidity</span>
        <span class="font-medium">65%</span>
      </div>
      <div class="flex items-center justify-between">
        <span class="flex items-center gap-2 text-sky-100">💨 Wind</span>
        <span class="font-medium">12 km/h</span>
      </div>
      <div class="flex items-center justify-between">
        <span class="flex items-center gap-2 text-sky-100">🌡️ Feels like</span>
        <span class="font-medium">35°C</span>
      </div>
    </div>
 
  </div>
</template>
<script>
export default {
    name: 'WeatherCard',
}
</script>