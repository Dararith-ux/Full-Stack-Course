import { createI18n } from 'vue-i18n'
import en from './en/index.js'
import kh from './kh/index.js'

const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('language') || 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    kh
  },
})

export default i18n
