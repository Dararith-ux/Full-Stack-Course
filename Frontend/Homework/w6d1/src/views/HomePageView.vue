<template>
    <div class="min-h-screen flex flex-col items-center justify-start py-10 gap-10">
        <SearchBar/>
        <WeatherCard/>
    </div>
</template>
<script>
import SearchBar from '../components/SearchBar.vue'
import WeatherCard from '../components/WeatherCard.vue'
import fetchWeatherData from '../utils/data'

export default {
  name: 'HomePageView',
  components: {
    SearchBar,
    WeatherCard
  },
  async mounted() {
    const data = await fetchWeatherData('Phnom Penh')
    console.log(data)
  }
}
</script>