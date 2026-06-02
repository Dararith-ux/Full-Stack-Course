import axios from 'axios';
const API_KEY = '63eed664c6d381887082dae0793d5ad0';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Example request
const res = await axios.get(BASE_URL, {
  params: {
    q: 'London',
    appid: API_KEY,
    units: 'metric' // for Celsius
  }
});
console.log(res.data);