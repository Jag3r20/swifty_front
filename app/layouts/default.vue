<template>
  <v-app>
    <navigation-layout>
      <v-main>
          <slot />
      </v-main>
    </navigation-layout>
    <cookies-consent />
  </v-app>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useTheme } from 'vuetify'

const visible = ref(false)

onMounted(() => {
  setTimeout(() => {
    visible.value = true
  }, 200)
})

const theme = useTheme()
const isDark = computed(() => theme.global.name.value === 'dark')
function toggleTheme() {
  theme.global.name.value = isDark.value ? 'light' : 'dark'
}
</script>