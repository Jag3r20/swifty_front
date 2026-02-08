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

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

const { $gsap } = useNuxtApp();

// Mobile detection
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1024);
const isMobile = computed(() => windowWidth.value < 768);

const handleResize = () => {
    windowWidth.value = window.innerWidth;
};

onMounted(() => {
    window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize);
});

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

const onStepHover = (event) => {
    const item = event.currentTarget;
    $gsap.to(item.children, {
        '--shadow-x': '35px',
        scale: 1.1,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
    });
};

const onStepUnhover = (event) => {
    const item = event.currentTarget;
    $gsap.to(item.children, {
        '--shadow-x': '10px',
        scale: 1,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
    });
};
</script>

<style scoped>
.avatar-shadow {
    --shadow-x: 10px;
    --shadow-blur: 0px;
    box-shadow: var(--shadow-x) 10px var(--shadow-blur) rgb(var(--v-theme-primary));
    will-change: transform, box-shadow;
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.cta-btn-primary {
    background: linear-gradient(90deg, rgb(var(--v-theme-primary)) 0%, rgba(var(--v-theme-primary), 0.9) 100%) !important;
    box-shadow: 0 4px 12px rgba(var(--v-theme-primary), 0.3) !important;
    transition: all 0.3s ease;
}

.cta-btn-primary:hover {
    box-shadow: 0 8px 20px rgba(var(--v-theme-primary), 0.4) !important;
    transform: translateY(-2px);
}
</style>
