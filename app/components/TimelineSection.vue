<template>
    <div>
        <SectionTitle title="Průběh spolupráce" />
        
        <v-container fluid class="px-5" id="prubeh-spoluprace">
            <v-row class="my-16 d-flex align-center justify-center" dense>
                <v-col v-for="step in steps" :key="step.title" cols="12" md="6" lg="4"
                    @mouseenter="onStepHover" @mouseleave="onStepUnhover" class="text-center py-4 timeline-item">
                    <v-avatar :size="isMobile ? 200 : 300" class="mb-4 avatar-shadow" :color="step.avatarColor">
                        <v-img :src="step.image" :alt="step.title"></v-img>
                    </v-avatar>
                    <div class="mt-4">
                        <v-icon size="36" color="primary">{{ step.icon }}</v-icon>
                        <h3 class="text-h6">{{ step.title }}</h3>
                        <p class="text-body-2">{{ step.description }}</p>
                    </div>
                </v-col>
            </v-row>
            
            <v-row justify="center" class="mt-6">
                <v-btn color="primary" size="x-large" class="text-center cta-btn-primary" href="#kontakt">
                    Začít<br>Spolupráci
                </v-btn>
            </v-row>
        </v-container>
    </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { useGsapAnimation } from '~/composables/useGsapAnimation'

const { $gsap } = useNuxtApp()
const { staggerUp } = useGsapAnimation()

// Mobile detection
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1024)
const isMobile = computed(() => windowWidth.value < 768)

const handleResize = () => {
    windowWidth.value = window.innerWidth
}

onMounted(() => {
    window.addEventListener('resize', handleResize)
    staggerUp('.timeline-item', { scrollStart: 'top 75%' })
})

onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize)
})

const steps = ref([
    {
        title: 'Domluva',
        description: 'Technická analýza zdarma. Nezávazně přijedeme k Vám a provedeme odbornou prohlídku Vašeho podkladu, pro nejlepší řešení na míru.',
        icon: 'mdi-handshake',
        image: '/handshake.webp',
        avatarColor: 'surface'
    },
    {
        title: 'Provedení',
        description: 'Rychlá realizace bez  prachu a zápachu. Využíváme technologii bezprašného broušení a rychleschnoucích materiálů pro minimální narušení Vašeho provozu.',
        icon: 'mdi-hammer-wrench',
        image: '/bratislava/img5.webp',
        avatarColor: 'primary'
    },
    {
        title: 'Předání',
        description: 'Okamžité využití. Po zaschnutí poslední vrstvy je podlaha připravena k užití.',
        icon: 'mdi-gift-outline',
        image: '/fotecky/OSHP.png',
        avatarColor: 'primary'
    }
]);

const onStepHover = (event: MouseEvent) => {
    const item = event.currentTarget as HTMLElement
    $gsap.to(item.children, {
        '--shadow-x': '35px',
        scale: 1.1,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
    })
}

const onStepUnhover = (event: MouseEvent) => {
    const item = event.currentTarget as HTMLElement
    $gsap.to(item.children, {
        '--shadow-x': '10px',
        scale: 1,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
    })
}
</script>
