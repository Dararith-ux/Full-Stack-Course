import axios from 'axios';
const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Example request

const fetchWeatherData = async (city) => {
    const res = await axios.get(BASE_URL, {
        params: {
            q: city,
            appid: API_KEY,
            units: 'metric'
        }
    });
    return res.data;
};

export default fetchWeatherData;