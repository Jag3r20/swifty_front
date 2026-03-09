import posthog from 'posthog-js'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  posthog.init(config.public.posthogKey as string, {
    api_host: (config.public.posthogHost as string) || 'https://eu.i.posthog.com',
    persistence: 'localStorage+cookie',
    autocapture: true,
    capture_pageview: true,
    // Start opted out — consent composable will opt in when user accepts
    opt_out_capturing_by_default: true,
  })

  return {
    provide: {
      posthog: posthog,
    },
  }
})
