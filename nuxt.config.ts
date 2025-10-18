import vuetify from 'vite-plugin-vuetify'

export default defineNuxtConfig({
  css: [
    'vuetify/styles',
    '@mdi/font/css/materialdesignicons.css',
    '~/assets/css/global.css',
  ],

  build: {
    transpile: ['vuetify'],
  },
  app: {
    head: {
      link: [
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap' }
      ]
    }
  },
  vite: {
    define: {
      'process.env.DEBUG': false,
    },
    plugins: [
      vuetify(),
    ],
  },
})