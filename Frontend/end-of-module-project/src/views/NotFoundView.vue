<template>
    <div class="min-h-screen flex flex-col">
        <div class="flex-grow flex items-center justify-center px-6">
        <div class="text-center">
            <h1 class="text-6xl font-extrabold text-gray-900 mb-4">Error 404</h1>
            <p class="text-xl text-gray-600 mb-8">{{ t('common.pageNotFound.subtitle') }}</p>
            <router-link to="/" class="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors">{{ t('common.pageNotFound.backToHome') }}</router-link>
        </div>
        </div>
    </div>
</template>
<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>