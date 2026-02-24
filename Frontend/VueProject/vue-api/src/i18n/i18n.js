
import { createI18n } from 'vue-i18n';
import en from '../locales/en';
import km from '../locales/km';

const i18n = createI18n({
  legacy: false, // Use Composition API mode
  locale: 'en', // Default language
  fallbackLocale: 'en', // Fallback language
  messages: {
    en,
    km
  }
});

export default i18n;