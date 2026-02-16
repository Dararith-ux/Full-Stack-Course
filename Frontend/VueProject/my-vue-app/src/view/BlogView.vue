<template>
  <div class="max-w-6xl mx-auto px-8 py-12">
    <h1 class="text-5xl font-bold text-center mb-2">📝 Blog</h1>
    <p class="text-center text-gray-600 text-xl mb-12">Articles, tutorials, and insights</p>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <article 
        v-for="post in blogPosts" 
        :key="post.id"
        class="bg-white p-8 rounded-lg shadow-md transition-all hover:-translate-y-1 hover:shadow-xl">
        <div class="text-5xl mb-4">{{ post.emoji }}</div>
        <span class="inline-block px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-sm mb-4">
          {{ post.category }}
        </span>
        <h2 class="text-2xl font-semibold text-gray-800 mb-3">{{ post.title }}</h2>
        <div class="flex gap-4 text-sm text-gray-600 mb-4">
          <span>{{ post.author }}</span>
          <span>{{ post.date }}</span>
          <span>{{ post.readTime }}</span>
        </div>
        <p class="text-gray-700 leading-relaxed mb-6">{{ post.excerpt }}</p>
        
        <!-- Navigate to post detail -->
        <router-link 
          :to="{ name: 'blog-post', params: { slug: post.slug } }"
          class="text-emerald-600 font-semibold hover:text-emerald-700 hover:underline">
          Read More →
        </router-link>
      </article>
    </div>
  </div>
</template>

<script>
import { blogPosts } from '@/data/blogPosts'

export default {
  name: 'BlogView',
  data() {
    return {
      blogPosts
    }
  }
}
</script>