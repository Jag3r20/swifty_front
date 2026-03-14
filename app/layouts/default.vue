<template>
  <v-app>
    <navigation-layout>
      <slot />
    </navigation-layout>
    <cookies-consent />
  </v-app>
</template>

<script setup lang="ts">
if (import.meta.client && !localStorage.getItem('theme')) {
  localStorage.setItem('theme', 'light')
}
</script>