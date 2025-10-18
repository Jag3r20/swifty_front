import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((nuxtApp) => {
  const light = {
    dark: false,
    colors: {
      primary: '#FF7E47',       // Orange
      secondary: '#909CC2',     // Blue-Grey
      background: '#F5F5F5',    // Light Grey
      surface: '#1C1D21',       // Dark Grey
      text: '#000000',          // Black
      error: '#D32F2F',         // Red
      info: '#0288D1',          // Light Blue
      success: '#388E3C',       // Green
      warning: '#FBC02D',       // Yellow
    },
    variables: {
      'border-radius': '80px',    // Standard border radius
      'border-color': '#000000',
      'border-opacity': 0.12,
      'high-emphasis-opacity': 0.87,
      'medium-emphasis-opacity': 0.60,
      'disabled-opacity': 0.38,
      'idle-opacity': 0.04,
      'hover-opacity': 0.04,
      'focus-opacity': 0.12,
      'selected-opacity': 0.08,
      'activated-opacity': 0.12,
      'pressed-opacity': 0.12,
      'dragged-opacity': 0.08,
      'theme-kbd': '#212529',
      'theme-on-kbd': '#FFFFFF',
      'theme-code': '#F5F5F5',
      'theme-on-code': '#000000',
    },
  }

  const dark = {
    dark: true,
    colors: {
      primary: '#90CAF9',       // Light Blue
      secondary: '#CE93D8',     // Light Purple
      background: '#121212',    // Dark Grey
      surface: '#1E1E1E',       // Darker Grey
      text: '#E0E0E0',          // Light Grey
      error: '#EF9A9A',         // Light Red
      info: '#81D4FA',          // Lighter Blue
      success: '#A5D6A7',       // Light Green
      warning: '#FFD54F',       // Light Yellow
    },
    variables: {
      'border-radius': 'xl',
      'border-color': '#FFFFFF',
      'border-opacity': 0.12,
      'high-emphasis-opacity': 0.87,
      'medium-emphasis-opacity': 0.60,
      'disabled-opacity': 0.38,
      'idle-opacity': 0.04,
      'hover-opacity': 0.04,
      'focus-opacity': 0.12,
      'selected-opacity': 0.08,
      'activated-opacity': 0.12,
      'pressed-opacity': 0.12,
      'dragged-opacity': 0.08,
      'theme-kbd': '#E0E0E0',
      'theme-on-kbd': '#000000',
      'theme-code': '#1E1E1E',
      'theme-on-code': '#FFFFFF',
    },
  }

  const vuetify = createVuetify({
    theme: {
      defaultTheme: 'light',
      themes: { light, dark },
    },
    icons: {
      defaultSet: 'mdi',
    },
    defaults: {
      VCard: {
        rounded: 'xl',  // Use your theme variable
        elevation: 2,
      },
      VBtn: {
        rounded: 'xl',
      },
    },
  })

  nuxtApp.vueApp.use(vuetify)
})
