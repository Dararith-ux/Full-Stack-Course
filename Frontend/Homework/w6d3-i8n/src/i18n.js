import { createI18n } from 'vue-i18n'
import en from './locales/en/index.js'
import km from './locales/kh/index.js'

const i18n = createI18n({
  legacy: true,
  locale: localStorage.getItem('language') || 'en',
  fallbackLocale: 'en',

  messages: {
    en,
    km
  },

  numberFormats: {
    en: {
      decimal: {
        style: 'decimal',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }
    },
    km: {
      decimal: {
        style: 'decimal',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }
    }
  },

  datetimeFormats: {
    en: {
      short: {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      },
      long: {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }
    },
    km: {
      short: {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      },
      long: {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }
    }
  }
})

export default i18n