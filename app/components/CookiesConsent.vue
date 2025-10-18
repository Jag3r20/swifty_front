<template>
  <v-bottom-sheet
    v-model="showDialog"
    :scrim="false"
    location="bottom"
    persistent
    :close-on-back="false"
    :close-on-content-click="false"
    class="ma-6 cookie-consent-bottom-sheet"
  >
    <v-card
      class="cookie-consent-card"
      elevation="8"
      rounded="none"
    >
      <v-card-text class="pa-6">
        <div class="d-flex align-center mb-4">
          <v-icon
            size="32"
            color="primary"
            class="mr-3"
          >
            mdi-cookie
          </v-icon>
          <v-card-title class="pa-0 text-h6 font-weight-bold">
            Používáme cookies
          </v-card-title>
        </div>
        
        <p class="text-body-1 mb-4">
          Používáme cookies pro zlepšení vašeho zážitku a analýzu návštěvnosti.
          Podívejte se na naše 
          <a 
            href="/gdpr" 
            class="text-primary text-decoration-none"
            target="_blank"
          >
            Zásady ochrany osobních údajů
          </a>.
        </p>
        
        <div class="d-flex justify-end ga-2" :class="{ 'flex-column': $vuetify.display.smAndDown }">
          <v-btn
            variant="outlined"
            @click="rejectAll"
          >
            Odmítnout
          </v-btn>
          <v-btn
            color="primary"
            @click="acceptAll"
          >
            Přijmout vše
          </v-btn>
        </div>
      </v-card-text>
    </v-card>
  </v-bottom-sheet>
</template>

<script setup>
import { onMounted, computed } from "vue";
import { useAnalytics } from "~/composables/useAnalytics";

const { isPending, hasConsent, hasRejected, acceptAnalytics, rejectAnalytics, initializeConsent } = useAnalytics();

// Show dialog only when consent is pending
const showDialog = computed(() => isPending.value);

onMounted(() => {
    console.log('CookieConsent component mounted');
    initializeConsent();
});

function acceptAll() {
    acceptAnalytics();
}

function rejectAll() {
    rejectAnalytics();
}
</script>

<style scoped>
.cookie-consent-bottom-sheet {
    box-shadow: none !important;
}
</style>