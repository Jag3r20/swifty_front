<template>
    <v-container fluid class="pa-0 ma-0 pt-16">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" class="py-2 px-16 title-card position-relative overflow-hidden">
                    <v-card-title class="text-h5 font-weight-bold">
                        {{ title }}
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useGsapAnimation } from '~/composables/useGsapAnimation'

defineProps<{ title: string }>()

const { slideFrom } = useGsapAnimation()

onMounted(() => {
    slideFrom('.title-card', 'left', {
        duration: 0.5,
        scrollStart: 'top 80%',
    })
})
</script>
