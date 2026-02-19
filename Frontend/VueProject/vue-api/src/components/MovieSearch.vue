<template>
  <div class="container mx-auto px-4 py-8 pt-20 bg-blue-950 min-w-full h-screen">
    <h1 class="text-4xl font-bold text-center mb-8 text-white">Movie Search</h1>
    
    <!-- Search Input -->
    <div class="max-w-2xl mx-auto mb-8">
      <input
        v-model="searchQuery"
        @input="handleSearch"
        type="text"
        placeholder="Search for movies..."
        class="w-full px-6 py-4 text-lg text-gray-200 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-500"
      />
    </div>
    
    <!-- Loading State -->
    <div v-if="loading" class="text-center py-12">
      <div class="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto"></div>
      <p class="mt-4 text-gray-600">Searching movies...</p>
    </div>
    
    <!-- Error State -->
    <div v-else-if="error" class="text-center py-12">
      <p class="text-red-500 text-lg">{{ error }}</p>
    </div>
    
    <!-- No Results -->
    <div v-else-if="searchQuery && movies.length === 0 && !loading" class="text-center py-12">
      <p class="text-gray-500 text-lg">No movies found. Try another search term.</p>
    </div>
    
    <!-- Movies Grid -->
    <div v-else-if="movies.length > 0" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div 
        v-for="movie in movies" 
        :key="movie.imdbID"
        class="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
      >
        <img 
          :src="movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'" 
          :alt="movie.Title"
          class="w-full h-80 object-cover"
        />
        <div class="p-4">
          <h3 class="font-semibold text-gray-800 truncate">{{ movie.Title }}</h3>
          <p class="text-sm text-gray-600">{{ movie.Year }}</p>
        </div>
      </div>
    </div>
    
    <!-- Initial State -->
    <div v-else class="text-center py-12">
      <p class="text-gray-500 text-lg">Start typing to search for movies...</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'MovieSearch',
  
  data() {
    return {
      searchQuery: '',
      movies: [],
      loading: false,
      error: null,
      debounceTimer: null
    };
  },
  
  methods: {
    handleSearch() {
      // Clear previous timer
      clearTimeout(this.debounceTimer);
      
      // Don't search if query is empty
      if (!this.searchQuery.trim()) {
        this.movies = [];
        return;
      }
      
      // Wait 500ms after user stops typing
      this.debounceTimer = setTimeout(() => {
        this.searchMovies();
      }, 500);
    },
    
    async searchMovies() {
      this.loading = true;
      this.error = null;
      
      try {
        const API_KEY = '8c5df5a0'; // Replace with your actual API key
        const response = await axios.get('https://www.omdbapi.com/', {
          params: {
            apikey: API_KEY,
            s: this.searchQuery,
            type: 'movie'
          }
        });
        
        if (response.data.Response === 'True') {
          this.movies = response.data.Search;
        } else {
          this.movies = [];
          this.error = response.data.Error;
        }
      } catch (error) {
        this.error = 'Failed to search movies. Please try again.';
        console.error('API Error:', error);
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>