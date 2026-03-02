import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { colors } from '~/constants/colors'

export default defineNuxtPlugin((nuxtApp) => {
  const light = {
    dark: false,
    colors: {
      primary: colors.primary,
      secondary: colors.secondary,
      background: colors.light.background,
      surface: colors.light.surface,
      text: colors.light.text,
      error: colors.error.light,
      info: colors.info.light,
      success: colors.success.light,
      warning: colors.warning.light,
    },
  }

  const dark = {
    dark: true,
    colors: {
      primary: colors.primary,
      secondary: colors.secondary,
      background: colors.dark.background,
      surface: colors.dark.surface,
      text: colors.dark.text,
      error: colors.error.dark,
      info: colors.info.dark,
      success: colors.success.dark,
      warning: colors.warning.dark,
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
