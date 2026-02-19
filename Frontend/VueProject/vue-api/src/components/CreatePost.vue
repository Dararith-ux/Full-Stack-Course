<template>
  <div class="container mx-auto px-4 py-8 max-w-2xl">
    <h1 class="text-3xl font-bold mb-6">Create New Post</h1>
    
    <!-- Success Message -->
    <div v-if="successMessage" class="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded">
      {{ successMessage }}
    </div>
    
    <!-- Error Message -->
    <div v-if="error" class="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
      {{ error }}
    </div>
    
    <!-- Form -->
    <form @submit.prevent="createPost" class="bg-white shadow-md rounded-lg p-6">
      <div class="mb-4">
        <label for="title" class="block text-gray-700 font-semibold mb-2">Title</label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          placeholder="Enter post title"
        />
      </div>
      
      <div class="mb-6">
        <label for="body" class="block text-gray-700 font-semibold mb-2">Content</label>
        <textarea
          id="body"
          v-model="form.body"
          required
          rows="6"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          placeholder="Write your post content..."
        ></textarea>
      </div>
      
      <button
        type="submit"
        :disabled="loading"
        class="w-full bg-blue-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {{ loading ? 'Creating...' : 'Create Post' }}
      </button>
    </form>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'CreatePost',
  
  data() {
    return {
      form: {
        title: '',
        body: ''
      },
      loading: false,
      successMessage: '',
      error: null
    };
  },
  
  methods: {
    async createPost() {
      this.loading = true;
      this.error = null;
      this.successMessage = '';
      
      try {
        const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
          title: this.form.title,
          body: this.form.body,
          userId: 1
        });
        
        console.log('Created post:', response.data);
        this.successMessage = `Post created successfully! ID: ${response.data.id}`;
        
        // Clear form
        this.form.title = '';
        this.form.body = '';
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          this.successMessage = '';
        }, 5000);
        
      } catch (error) {
        this.error = 'Failed to create post. Please try again.';
        console.error('API Error:', error);
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>