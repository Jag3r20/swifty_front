<template>
  <NuxtLayout>
    <v-container class="error-page fill-height" fluid>
      <v-row align="center" justify="center" class="fill-height">
        <v-col cols="12" sm="10" md="7" lg="5" class="text-center">

          <p class="error-code text-primary font-weight-black">{{ error.statusCode }}</p>

          <h1 class="text-h4 text-sm-h3 font-weight-bold mb-4">
            {{ title }}
          </h1>

          <p class="text-body-1 error-description mb-8">
            {{ description }}
          </p>

          <div class="d-flex justify-center ga-3 flex-wrap">
            <v-btn
              color="primary"
              variant="flat"
              size="large"
              rounded="lg"
              class="cta-btn"
              @click="handleError"
            >
              <v-icon start>mdi-home-outline</v-icon>
              Zpět na hlavní stránku
            </v-btn>
            <v-btn
              variant="outlined"
              size="large"
              rounded="lg"
              @click="goBack"
            >
              <v-icon start>mdi-arrow-left</v-icon>
              Zpět
            </v-btn>
          </div>

        </v-col>
      </v-row>
    </v-container>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const title = computed(() => {
  switch (props.error.statusCode) {
    case 404: return 'Stránka nenalezena'
    case 403: return 'Přístup odepřen'
    case 500: return 'Chyba serveru'
    default:  return 'Něco se pokazilo'
  }
})

const description = computed(() => {
  switch (props.error.statusCode) {
    case 404: return 'Stránka, kterou hledáte, neexistuje nebo byla přesunuta.'
    case 403: return 'Nemáte oprávnění k zobrazení této stránky.'
    case 500: return 'Na serveru došlo k chybě. Zkuste to prosím znovu.'
    default:  return props.error.message || 'Nastala neočekávaná chyba.'
  }
})

function handleError() {
  clearError({ redirect: '/' })
}

function goBack() {
  if (window.history.length > 1) {
    window.history.back()
  } else {
    clearError({ redirect: '/' })
  }
}
</script>
