import posthog from 'posthog-js'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const key = config.public.posthogKey as string

  if (!key) {
    return { provide: { posthog: null } }
  }

  posthog.init(key, {
    api_host: (config.public.posthogHost as string) || 'https://eu.i.posthog.com',
    persistence: 'localStorage+cookie',
    autocapture: true,
    capture_pageview: true,
    // Start opted out — consent composable will opt in when user accepts
    opt_out_capturing_by_default: true,
  })

  return { provide: { posthog } }
})
