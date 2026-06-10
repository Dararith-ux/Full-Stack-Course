<!-- components/LanguageSwitcher.vue -->
<template>
  <div class="flex gap-2">
    <button
      v-for="lang in languages"
      :key="lang.code"
      @click="changeLanguage(lang.code)"
      :class="[
        'px-4 py-2 rounded-lg font-medium transition-all',
        locale === lang.code
          ? 'bg-blue-500 text-white shadow-lg'
          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
      ]"
    >
      {{ lang.name }}
    </button>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n';

const { locale } = useI18n();

const languages = [
  { code: 'en', name: 'English' },
  { code: 'km', name: 'ខ្មែរ' },
];

const changeLanguage = (lang) => {
  locale.value = lang;
  localStorage.setItem('language', lang);
};
</script>