import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((nuxtApp) => {
  const light = {
    dark: false,
    colors: {
      primary: '#FF7E47',
      secondary: '#909CC2',
      background: '#F5F5F5',
      surface: '#1C1D21',
      text: '#000000',
      error: '#D32F2F',
      info: '#0288D1',
      success: '#388E3C',
      warning: '#FBC02D',
    },
  }

  const dark = {
    dark: true,
    colors: {
      primary: '#FF7E47',
      secondary: '#909CC2',
      background: '#1C1D21',
      surface: '#212121',
      text: '#FFFFFF',
      error: '#EF9A9A',
      info: '#81D4FA',
      success: '#A5D6A7',
      warning: '#FFD54F',
    },
  }

  const vuetify = createVuetify({
    ssr: true,
    theme: {
      defaultTheme: 'light',
      themes: { light, dark },
    },
    icons: {
      defaultSet: 'mdi',
    },
    defaults: {
      VCard: {
        rounded: 0,
        elevation: 2,
        class: 'transition-all',
      },
      VBtn: {
        rounded: 0,
        class: 'font-weight-600 letter-spacing-1',
      },
      VTextarea: {
        maxHeight: '200px',
        rounded: 0,
      },
      VTextField: {
        rounded: 0,
      },
      VTab: {
        class: 'text-subtitle-2 font-weight-600',
      },
    },
  })

  nuxtApp.vueApp.use(vuetify)
})