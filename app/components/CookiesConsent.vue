<template>
  <v-bottom-sheet
    v-model="showDialog"
    :scrim="false"
    location="bottom"
    persistent
    :close-on-back="false"
    :close-on-content-click="false"
    class="ma-4 ma-sm-6 cookie-consent-bottom-sheet"
  >
    <v-card class="cookie-consent-card" elevation="8">
      <v-card-text class="pa-5 pa-sm-6">
        <div class="d-flex align-center mb-3">
          <v-icon size="28" color="primary" class="mr-3">mdi-cookie-outline</v-icon>
          <span class="text-h6 font-weight-bold">Cookies a soukromí</span>
        </div>

        <p class="text-body-2 cookie-consent-text mb-4">
          Používáme analytické cookies (PostHog) ke sledování návštěvnosti a zlepšování webu.
          Vaše volba bude uložena. Více v&nbsp;
          <a href="/gdpr" class="text-primary text-decoration-none" target="_blank">
            Zásadách ochrany osobních údajů
          </a>.
        </p>

        <v-expand-transition>
          <div v-if="showDetails" class="cookie-consent-details mb-4">
            <div class="cookie-row">
              <div>
                <p class="text-body-2 font-weight-medium">Nezbytné cookies</p>
                <p class="text-caption cookie-consent-muted">Nutné pro fungování webu. Nelze vypnout.</p>
              </div>
              <v-chip size="small" color="success" variant="tonal">Vždy aktivní</v-chip>
            </div>
            <v-divider class="my-3" />
            <div class="cookie-row">
              <div>
                <p class="text-body-2 font-weight-medium">Analytické cookies</p>
                <p class="text-caption cookie-consent-muted">PostHog — anonymní analýza návštěvnosti.</p>
              </div>
              <v-switch
                v-model="analyticsToggle"
                color="primary"
                density="compact"
                hide-details
                inset
              />
            </div>
          </div>
        </v-expand-transition>

        <div class="cookie-consent-actions">
          <v-btn
            variant="text"
            size="small"
            class="text-medium-emphasis"
            @click="showDetails = !showDetails"
          >
            {{ showDetails ? 'Skrýt nastavení' : 'Upravit nastavení' }}
            <v-icon size="16" class="ml-1">{{ showDetails ? 'mdi-chevron-up' : 'mdi-chevron-down' }}</v-icon>
          </v-btn>

          <div class="d-flex ga-2 flex-wrap justify-end">
            <v-btn variant="outlined" size="small" @click="rejectAll">
              Odmítnout vše
            </v-btn>
            <v-btn
              v-if="showDetails"
              variant="outlined"
              size="small"
              color="primary"
              @click="saveCustom"
            >
              Uložit volbu
            </v-btn>
            <v-btn color="primary" size="small" @click="acceptAll">
              Přijmout vše
            </v-btn>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </v-bottom-sheet>
</template>

<script setup lang="ts">
import { useAnalytics } from '~/composables/useAnalytics'

const { isPending, acceptAnalytics, rejectAnalytics, initializeConsent } = useAnalytics()

const showDialog = computed(() => isPending.value)
const showDetails = ref(false)
const analyticsToggle = ref(true)

onMounted(() => {
  initializeConsent()
})

function acceptAll() {
  analyticsToggle.value = true
  acceptAnalytics()
}

function rejectAll() {
  analyticsToggle.value = false
  rejectAnalytics()
}

function saveCustom() {
  if (analyticsToggle.value) {
    acceptAnalytics()
  } else {
    rejectAnalytics()
  }
}
</script>
