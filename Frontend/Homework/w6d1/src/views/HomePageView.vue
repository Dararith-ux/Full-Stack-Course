<template>
    <div class="min-h-screen flex flex-col items-center justify-start py-10 gap-10">
        <SearchBar/>
        <WeatherCard/>
    </div>
</template>
<script>
import SearchBar from '../components/SearchBar.vue'
import WeatherCard from '../components/WeatherCard.vue'
import { useWeatherStore } from '@/stores/data.js';

export default {
  name: 'HomePageView',
  components: {
    SearchBar,
    WeatherCard
  },
  setup(){
    const weatherStore = useWeatherStore();
    return { weatherStore}
  },
  
}
</script>