import { ref, computed } from 'vue'

// Global state for analytics consent
const analyticsConsent = ref<boolean | null>(null)

export const useAnalytics = () => {
  const hasConsent = computed(() => analyticsConsent.value === true)
  const hasRejected = computed(() => analyticsConsent.value === false)
  const isPending = computed(() => analyticsConsent.value === null)

  const initializeConsent = () => {
    if (!process.client) {
      analyticsConsent.value = null
      return
    }
    const stored = localStorage.getItem('cookie-consent')
    if (stored === 'accepted') {
      analyticsConsent.value = true
      enableAnalytics()
    } else if (stored === 'rejected') {
      analyticsConsent.value = false
    }
    // else: remains null → banner stays visible
  }

  const acceptAnalytics = () => {
    if (!process.client) return
    localStorage.setItem('cookie-consent', 'accepted')
    analyticsConsent.value = true
    enableAnalytics()
  }

  const rejectAnalytics = () => {
    if (!process.client) return
    localStorage.setItem('cookie-consent', 'rejected')
    analyticsConsent.value = false
    disableAnalytics()
  }

  const enableAnalytics = () => {
    if (!process.client) return
    const { $posthog } = useNuxtApp()
    if ($posthog) {
      $posthog.opt_in_capturing()
      $posthog.capture('$pageview')
    }
  }

  const disableAnalytics = () => {
    if (!process.client) return
    const { $posthog } = useNuxtApp()
    if ($posthog) {
      $posthog.opt_out_capturing()
    }
  }

  const resetConsent = () => {
    if (!process.client) return
    localStorage.removeItem('cookie-consent')
    analyticsConsent.value = null
    disableAnalytics()
  }

  return {
    hasConsent,
    hasRejected,
    isPending,
    initializeConsent,
    acceptAnalytics,
    rejectAnalytics,
    enableAnalytics,
    disableAnalytics,
    resetConsent,
  }
}
