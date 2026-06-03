import axios from 'axios';
import { defineStore } from 'pinia'
const API_KEY = '63eed664c6d381887082dae0793d5ad0';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Example request
export const useWeatherStore = defineStore('weather', {
    state: () => ({
        weatherData: null,
        isLoading: true,
        searchQuery: null,
        error : null,
        defaultCity: 'Phnom Penh',
        searchedCity: ''
    }),
    getters: {
        city: (state) => state.weatherData?.name ?? 'Unknown',
        country: (state) => state.weatherData?.sys?.country ?? 'Unknown',
        icon: (state) => state.weatherData?.weather?.[0]?.icon ? `https://openweathermap.org/img/wn/${state.weatherData.weather[0].icon}@2x.png` : null,
        temp: (state) => state.weatherData?.main?.temp ?? 'Unknown',
        condition: (state) => state.weatherData?.weather?.[0]?.main ?? 'Unknown',
        humidity: (state) => state.weatherData?.main?.humidity ?? 'Unknown',
        wind: (state) => state.weatherData?.wind?.speed ?? 'Unknown',
        feelLike: (state) => state.weatherData?.main?.feels_like ?? 'Unknown',
    },
    actions: {
        async fetchWeatherData(city) {
            this.isLoading = true
            this.searchQuery =  city
            this.error = null
            try {
                const res = await axios.get(BASE_URL,{
                    params:{
                        q: city,
                        appid: API_KEY,
                        units:'metric'
                    }
                })
                this.weatherData = res.data
            }
            catch(err){
                this.error = err.response?.status === 404 ? `city "${city}" not found` : 'Something went wrong please try again'
                this.weatherData =null
            }
            finally {
                this.isLoading=false
            }
        },
        clearWeather () {
            this.error = null,
            this.weatherData = null, 
            this.searchQuery=null
        },
        handleSearch() {
            if (this.searchedCity.trim()) {                             
                this.fetchWeatherData(this.searchedCity.trim());
            }
        }
    }
})