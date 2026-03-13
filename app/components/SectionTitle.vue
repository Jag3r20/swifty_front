<template>
    <v-container fluid class="pa-0 ma-0 pt-16">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card ref="cardRef" variant="flat" color="primary" class="py-2 px-16 title-card position-relative overflow-hidden">
                    <v-card-title class="text-h5 font-weight-bold">
                        {{ title }}
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useGsapAnimation } from '~/composables/useGsapAnimation'

defineProps<{ title: string }>()

const cardRef = ref<InstanceType<typeof import('vuetify/components').VCard> | null>(null)
const { slideFrom } = useGsapAnimation()

onMounted(() => {
    const el = cardRef.value?.$el
    if (!el) return
    slideFrom(el, 'left', {
        trigger: el,
        duration: 0.5,
        scrollStart: 'top 80%',
    })
})
</script>
