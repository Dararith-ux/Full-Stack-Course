<template>
    <div>
        <h2>{{ message }}</h2>
    </div>
</template>
<script>
import axios from 'axios';
export default {
  name: 'Data',
  data() {
    return {
      message: 'Hello, Vue!'
    };
  },
  async created() {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/photos');
      console.log(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
};
</script>