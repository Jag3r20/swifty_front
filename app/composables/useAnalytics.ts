import { ref, computed } from 'vue'

// Global state for analytics consent
const analyticsConsent = ref<boolean | null>(null)

export const useAnalytics = () => {
  const hasConsent = computed(() => analyticsConsent.value === true)
  const hasRejected = computed(() => analyticsConsent.value === false)
  const isPending = computed(() => analyticsConsent.value === null)

  const initializeConsent = () => {
    if (process.client) {
      const stored = localStorage.getItem('cookie-consent')
      console.log('Cookie consent stored value:', stored) // Debug log
      if (stored === 'accepted') {
        analyticsConsent.value = true
        enableAnalytics()
      } else if (stored === 'rejected') {
        analyticsConsent.value = false
        disableAnalytics()
      } else {
        analyticsConsent.value = null
      }
    } else {
      // On server side, default to pending
      analyticsConsent.value = null
    }
  }

  const acceptAnalytics = () => {
    if (process.client) {
      localStorage.setItem('cookie-consent', 'accepted')
      analyticsConsent.value = true
      enableAnalytics()
    }
  }

  const rejectAnalytics = () => {
    if (process.client) {
      localStorage.setItem('cookie-consent', 'rejected')
      analyticsConsent.value = false
      disableAnalytics()
    }
  }

  const enableAnalytics = () => {
    if (process.client && hasConsent.value) {
      // Enable gtag
      if (window.gtag) {
        window.gtag('consent', 'update', {
          analytics_storage: 'granted'
        })
      }
    }
  }

  const disableAnalytics = () => {
    if (process.client) {
      // Disable gtag
      if (window.gtag) {
        window.gtag('consent', 'update', {
          analytics_storage: 'denied'
        })
      }
    }
  }

  const resetConsent = () => {
    if (process.client) {
      localStorage.removeItem('cookie-consent')
      analyticsConsent.value = null
    }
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
    resetConsent
  }
}

// Global type declaration for gtag
declare global {
  interface Window {
    gtag: (...args: any[]) => void
  }
}
