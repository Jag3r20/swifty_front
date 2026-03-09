import vuetify from 'vite-plugin-vuetify'

// TODO: Replace Google Fonts CDN with `@nuxt/fonts` module for self-hosting.
// Run: npx nuxi module add @nuxt/fonts  — then remove the preconnect/stylesheet links below.

export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      posthogKey: process.env.POSTHOG_KEY || '',
      posthogHost: process.env.POSTHOG_HOST || 'https://eu.i.posthog.com',
    },
  },

  css: [
    'vuetify/styles',
    '@mdi/font/css/materialdesignicons.css',
    '~/assets/css/global.scss',
  ],

  build: {
    transpile: ['vuetify'],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'cs' },
      title: 'Podlahy Swifty | Průmyslové podlahy a epoxidové nátěry',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Specializujeme se na průmyslové podlahy, epoxidové nátěry a polyuretanové povrchy. Realizace za provozu, záruka kvality.',
        },
        { name: 'theme-color', content: '#FF7E47' },
      ],
      link: [
        // Preconnect reduces latency for the Google Fonts CDN requests
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Tomorrow:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap',
        },
      ],
    },
  },

  vite: {
    define: {
      'process.env.DEBUG': false,
    },
    plugins: [vuetify()],
  },
})
