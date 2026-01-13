<template>
    <section id="hero" class="hero-section position-relative overflow-hidden">
        <!-- Desktop Layout -->
        <v-container fluid class="hero-content-wrapper position-relative d-none d-md-flex pa-0"
            style="min-height: 100vh;">
            <v-row class="fill-height align-center ma-0 w-100">
                <!-- Text Column -->
                <v-col cols="12" md="5" class="py-16 px-8 px-lg-12 hero-text-column d-flex flex-column justify-center">
                    <!-- Badge -->
                    <div class="mb-6 animate-slide-up">
                        <v-chip size="small" color="primary" variant="tonal" prepend-icon="mdi-lightning-bolt" label>
                            Rychlé řešení pro váš provoz
                        </v-chip>
                    </div>

                    <!-- Main Heading -->
                    <h1 class="hero-title text-h2 font-weight-bold mb-6 line-height-tight animate-slide-up">
                        Podlahy, které <span class="text-primary">fungují</span>
                    </h1>

                    <!-- Subtitle -->
                    <p class="hero-subtitle text-h6 mb-8 text-medium-emphasis font-weight-regular animate-slide-up-delayed"
                        style="max-width: 90%;">
                        Podlaha, která <span class="text-primary font-weight-bold">vydrží</span> přetížení.
                        Realizace, která <span class="text-primary font-weight-bold">nezastaví</span> váš provoz.
                    </p>

                    <!-- Key Features with Icons -->
                    <div class="mb-10 animate-fade-in-delayed">
                        <div v-for="feature in features" :key="feature.text" class="d-flex align-center mb-4">
                            <v-icon color="primary" size="20" class="mr-3">{{ feature.icon }}</v-icon>
                            <span class="text-body-1">{{ feature.text }}</span>
                        </div>
                    </div>

                    <!-- CTA Buttons -->
                    <div class="d-flex ga-4 animate-scale-in mb-10">
                        <v-btn color="primary" size="large" variant="flat" href="#kontakt"
                            class="font-weight-bold px-8 elevation-4" rounded="lg">
                            <v-icon start>mdi-phone</v-icon>
                            Kontaktovat
                        </v-btn>
                        <v-btn color="primary" size="large" variant="outlined" href="#nase-prace"
                            class="font-weight-bold px-8" rounded="lg">
                            <v-icon start>mdi-briefcase</v-icon>
                            Naše práce
                        </v-btn>
                    </div>

                    <!-- Stats Row -->
                    <div class="hero-stats animate-fade-in-delayed">
                        <div v-for="(stat, index) in stats" :key="stat.label" class="d-flex align-center">
                            <div class="stat-item">
                                <div class="stat-value text-h5 font-weight-bold text-primary">{{ stat.value }}</div>
                                <div class="stat-label text-body-2 text-medium-emphasis">{{ stat.label }}</div>
                            </div>
                            <div v-if="index < stats.length - 1" class="stat-divider"></div>
                        </div>
                    </div>
                </v-col>

                <!-- Image Column -->
                <v-col cols="12" md="7" class="pa-0 hero-image-column position-relative">
                    <div class="hero-image-wrapper">
                        <v-img src="/bratislava/img4.webp" alt="Profesionální pokládka podlah" cover height="100vh"
                            class="hero-image">
                        </v-img>
                        <div class="hero-image-overlay"></div>
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <!-- Mobile Layout -->
        <div class="d-md-none hero-mobile">
            <div class="hero-mobile-image position-relative overflow-hidden" style="height: 45vh;">
                <v-img src="/bratislava/img4.webp" alt="Hero Background" cover class="hero-mobile-img">
                </v-img>
                <div class="hero-mobile-image-overlay"></div>
            </div>

            <v-container class="hero-mobile-content py-8 px-4">
                <div class="mb-4 animate-slide-up">
                    <v-chip size="small" color="primary" variant="tonal" prepend-icon="mdi-lightning-bolt" label>
                        Rychlé řešení
                    </v-chip>
                </div>

                <h1 class="text-h4 font-weight-bold mb-4 line-height-tight animate-slide-up">
                    Podlahy, které <span class="text-primary">fungují</span>
                </h1>

                <p class="text-body-1 mb-8 text-medium-emphasis animate-slide-up-delayed">
                    Podlaha, která <span class="text-primary font-weight-bold">vydrží</span>.
                    Realizace, která <span class="text-primary font-weight-bold">nezastaví</span> provoz.
                </p>

                <!-- Mobile Features -->
                <div class="mb-8">
                    <div v-for="feature in mobileFeatures" :key="feature.text" class="d-flex align-center mb-3">
                        <v-icon color="primary" size="18" class="mr-2">{{ feature.icon }}</v-icon>
                        <span class="text-body-2">{{ feature.text }}</span>
                    </div>
                </div>

                <!-- CTA Buttons -->
                <div class="d-flex flex-column ga-3 mb-8">
                    <v-btn color="primary" size="large" variant="flat" href="#kontakt" block class="font-weight-bold">
                        <v-icon start size="small">mdi-phone</v-icon>
                        Kontaktovat
                    </v-btn>
                    <v-btn color="primary" size="large" variant="outlined" href="#nase-prace" block
                        class="font-weight-bold">
                        <v-icon start size="small">mdi-briefcase</v-icon>
                        Naše práce
                    </v-btn>
                </div>

                <!-- Mobile Stats -->
                <div class="hero-mobile-stats">
                    <div v-for="stat in stats" :key="stat.label" class="stat-item-mobile text-center">
                        <div class="stat-value text-h5 font-weight-bold text-primary">{{ stat.value }}</div>
                        <div class="stat-label text-caption text-medium-emphasis">{{ stat.label }}</div>
                    </div>
                </div>
            </v-container>
        </div>

        <!-- Scroll Indicator -->
        <div class="scroll-indicator d-flex position-absolute bottom-0 start-50 translate-middle-x mb-6">
            <v-btn icon variant="text" size="small" href="#prubeh-spoluprace" class="animate-bounce">
                <v-icon color="primary">mdi-chevron-down</v-icon>
            </v-btn>
        </div>
    </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const { $gsap } = useNuxtApp();

const features = ref([
    { icon: 'mdi-clock-fast', text: 'Realizace do 72 hodin' },
    { icon: 'mdi-shield-check', text: '5 let záruka na práci' },
    { icon: 'mdi-factory', text: 'Montáž za plného provozu' },
    { icon: 'mdi-account-check', text: 'Profesionální a zkušený tým' }
]);

const mobileFeatures = ref([
    { icon: 'mdi-clock-fast', text: 'Do 72 hodin' },
    { icon: 'mdi-shield-check', text: '5 let záruka' },
    { icon: 'mdi-factory', text: 'Za provozu' },
    { icon: 'mdi-account-check', text: 'Profesionální tým' }
]);

const stats = ref([
    { value: '72h', label: 'Max. realizace' },
    { value: '0%', label: 'Prostoje' },
    { value: '5 let', label: 'Záruka' }
]);

onMounted(() => {
    $gsap.from('.hero-title', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2
    });

    $gsap.from('.hero-subtitle', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.4
    });
});
</script>

<style scoped>
/* Hero Section Styles */
.hero-section {
    min-height: 100vh;
    background: rgb(var(--v-theme-background));
    position: relative;
}

.hero-content-wrapper {
    z-index: 2;
    min-height: 100vh;
    display: flex;
    align-items: center;
}

.hero-text-column {
    background: rgb(var(--v-theme-background));
    z-index: 3;
}

.hero-title {
    line-height: 1.1;
    letter-spacing: -0.02em;
}

.hero-subtitle {
    opacity: 0.9;
    line-height: 1.5;
}

.hero-stats {
    display: flex;
    align-items: center;
    gap: 0;
}

.stat-item {
    padding: 0 24px;
}

.stat-divider {
    width: 1px;
    height: 40px;
    background: rgba(var(--v-border-color), var(--v-border-opacity));
}

.hero-image-column {
    position: relative;
    z-index: 1;
    overflow: hidden;
}

.hero-image-wrapper {
    position: relative;
    width: 100%;
    height: 100vh;
    overflow: hidden;
}

.hero-image-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(var(--v-theme-background), 0.3) 0%, transparent 100%);
    pointer-events: none;
}

.hero-mobile-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-top: 8px;
}

.stat-item-mobile {
    padding: 12px 8px;
}

.line-height-tight {
    line-height: 1.1;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes scaleIn {
    from {
        opacity: 0;
        transform: scale(0.95);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes bounce {

    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-10px);
    }
}

.animate-fade-in-delayed {
    animation: fadeIn 0.8s ease-out 0.6s both;
}

.animate-slide-up {
    animation: slideUp 0.8s ease-out 0.2s both;
}

.animate-slide-up-delayed {
    animation: slideUp 0.8s ease-out 0.4s both;
}

.animate-scale-in {
    animation: scaleIn 0.8s ease-out 0.8s both;
}

.animate-bounce {
    animation: bounce 2s ease-in-out infinite;
}
</style>
