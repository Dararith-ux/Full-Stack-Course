<!-- components/BlogPost.vue -->
<template>
  <article class="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
    <h2 class="text-2xl font-bold text-gray-800 mb-3">
      {{  post.title[locale]}}
    </h2>
    
    <p class="text-gray-600 mb-4 line-clamp-3">
      {{ post.excerpt[locale] }}
    </p>
    
    <div class="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
      <span>{{ $t('blog.posts.by', { author: post.author }) }}</span>
      <span>📅 {{ $d(post.date, 'short') }}</span>
      <span>⏱️ {{ $t('common.time.minRead', post.readTime) }}</span>
    </div>
    
    <div class="flex justify-between items-center">
      <div class="flex gap-4 text-sm text-gray-500">
        <span>👁️ {{ $n(post.views, 'decimal') }} {{ $t('blog.posts.views', post.views) }}</span>
        <span>💬 {{ $t('blog.posts.comments', post.comments) }}</span>
      </div>
      
      <button class="text-blue-500 hover:text-blue-600 font-semibold flex items-center gap-2">
        {{ $t('common.actions.readMore') }}
        <span>→</span>
      </button>
    </div>
  </article>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
defineProps({
  post: {
    type: Object,
    required: true
  }
});
</script>