<template>

    <div class="w-full max-w-xl">
        <div class="relative flex items-center">

            <!-- Search Icon -->
            <i class="ti ti-search absolute left-4 text-gray-400 text-lg pointer-events-none"></i>

            <!-- Input -->
            <input v-model="city" type="text" placeholder="Search city or location..."
                class="w-full bg-white border border-gray-200 rounded-xl pl-11 pr-28 py-3 text-sm text-gray-900 placeholder-gray-400 shadow-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all duration-150" />

            <!-- Search Button -->
            <button @click="search()"
                class="absolute right-2 flex items-center gap-1.5 bg-amber-400 hover:bg-amber-500 active:scale-95 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-all duration-150">
                <i class="ti ti-cloud-sun text-base"></i>
                Search
            </button>
        </div>
    </div>
</template>

<script>
import { useWeatherStore } from '@/stores/data';
export default {
    name: 'SearchBar',
    data() {
        return {
            city: ''
        }
    },
    setup() {
        const weatherStore = useWeatherStore()
        return { weatherStore }
    },
    methods: {
        search() {
            if (this.city.trim()) {                             
                this.weatherStore.fetchWeatherData(this.city.trim());
            }
        },
    }
}
</script>
