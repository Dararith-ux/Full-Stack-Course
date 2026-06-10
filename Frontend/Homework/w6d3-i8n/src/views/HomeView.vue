<template>
    <div class="min-h-screen bg-gray-50">

        <!-- Hero Section -->
        <section class="bg-white border-b">
            <div class="max-w-7xl mx-auto px-6 py-16 text-center">
                <h1 class="text-5xl font-bold text-gray-900 mb-4">
                    Welcome to Our Blog
                </h1>

                <p class="text-lg text-gray-600 max-w-2xl mx-auto">
                    Discover articles, tutorials, insights, and stories from our community.
                </p>

                <div class="mt-8 flex justify-center gap-4">
                    <button class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                        Explore Posts
                    </button>
                    <language-switcher />
                </div>
            </div>
        </section>

        <!-- Featured Section -->
        <section class="max-w-7xl mx-auto px-6 py-12">
            <div class="flex justify-between items-center mb-8">
                <h2 class="text-3xl font-bold text-gray-800">
                    Featured Posts
                </h2>

                <button class="text-blue-600 hover:text-blue-700 font-medium">
                    View All →
                </button>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <BlogPost v-for="post in blogPosts" :key="post.id" :post="post" />
            </div>
        </section>

        <!-- Latest Posts -->
        <section class="max-w-7xl mx-auto px-6 pb-16">
            <h2 class="text-3xl font-bold text-gray-800 mb-8">
                Latest Posts
            </h2>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <BlogPost v-for="post in posts" :key="post.id" :post="post" />
            </div>
        </section>

    </div>
</template>
<script setup>
import { ref } from 'vue'
import BlogPost from '@/components/BlogPost.vue'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue';
const blogPosts = ref([
    {
        id: 1,
        title: {
            en: 'Getting Started with Vue.js',
            km: 'ចាប់ផ្តើមជាមួយ Vue.js'
        },
        excerpt: {
            en: 'Learn the basics of Vue.js and build your first reactive application...',
            km: 'សិក្សាមូលដ្ឋានគ្រឹះរបស់ Vue.js និងបង្កើតកម្មវិធី Reactive ដំបូងរបស់អ្នក...'
        },
        author: 'John Doe',
        date: new Date('2026-01-15'),
        readTime: 5,
        views: 1234,
        comments: 12
    },
    {
        id: 2,
        title: {
            en: 'Understanding Composables',
            km: 'ការយល់ដឹងអំពី Composables'
        },
        excerpt: {
            en: 'Composables are reusable functions that encapsulate reactive logic...',
            km: 'Composables គឺជាមុខងារដែលអាចប្រើឡើងវិញបាន និងផ្ទុក Reactive Logic...'
        },
        author: 'Jane Smith',
        date: new Date('2026-01-20'),
        readTime: 8,
        views: 2567,
        comments: 23
    },
    {
        id: 3,
        title: {
            en: 'Building with Tailwind CSS',
            km: 'ការបង្កើតគេហទំព័រជាមួយ Tailwind CSS'
        },
        excerpt: {
            en: 'Tailwind CSS is a utility-first CSS framework for rapid UI development...',
            km: 'Tailwind CSS គឺជា CSS Framework ដែលផ្តោតលើ Utility Classes សម្រាប់ការអភិវឌ្ឍ UI យ៉ាងរហ័ស...'
        },
        author: 'Bob Johnson',
        date: new Date('2026-01-25'),
        readTime: 6,
        views: 1890,
        comments: 15
    }

]);


</script>