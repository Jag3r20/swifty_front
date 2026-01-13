<template>
    <div>
        <SectionTitle title="Průběh spolupráce" />
        
        <v-container fluid class="pa-0 py-10" id="prubeh-spoluprace">
            <v-row class="my-16 d-flex align-center justify-center" dense>
                <v-col v-for="step in steps" :key="step.title" cols="12" md="6" lg="4"
                    @mouseenter="onStepHover" @mouseleave="onStepUnhover" class="text-center timeline-item">
                    <v-avatar size="300" class="mb-4 avatar-shadow" :color="step.avatarColor">
                        <v-img :src="step.image" :alt="step.title"></v-img>
                    </v-avatar>
                    <div class="mt-4">
                        <v-icon size="36" color="primary">{{ step.icon }}</v-icon>
                        <h3>{{ step.title }}</h3>
                        <p>{{ step.description }}</p>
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
import { ref } from 'vue';

const { $gsap } = useNuxtApp();

const steps = ref([
    {
        title: 'Domluva',
        description: 'Společně doladíme detaily a očekávání',
        icon: 'mdi-handshake',
        image: '/handshake.webp',
        avatarColor: 'surface'
    },
    {
        title: 'Provedení',
        description: 'Postaráme se o kvalitní realizaci podle dohody',
        icon: 'mdi-hammer-wrench',
        image: '/bratislava/img5.webp',
        avatarColor: 'primary'
    },
    {
        title: 'Předání',
        description: 'Hotový výsledek odevzdáme včas a připravený k použití',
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
