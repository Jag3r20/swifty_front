<template>
    <section id="hero" class="hero-section position-relative overflow-hidden">

        <!-- ─── DESKTOP LAYOUT (≥ 1280px) ─── -->
        <v-container fluid class="hero-desktop d-none d-lg-flex pa-0">
            <v-row class="fill-height align-center ma-0 w-100">

                <!-- Text Column -->
                <v-col cols="12" lg="5" class="hero-text-col d-flex flex-column justify-center py-16 px-8 px-xl-12">

                    <h1 class="hero-title text-h2 font-weight-bold mb-6">
                        Podlahy, které Vás <span class="text-primary">nezastaví</span>
                    </h1>

                    <p class="hero-subtitle text-h6 mb-8 text-medium-emphasis font-weight-regular">
                        Podlaha, která
                        <span class="text-primary font-weight-bold">vydrží</span> Realizace, která <span
                            class="text-primary font-weight-bold">nezastaví</span> provoz
                    </p>

                    <div class="hero-features mb-10">
                        <div v-for="feature in features" :key="feature.text"
                            class="hero-feature-item d-flex align-center mb-4">
                            <v-icon color="primary" size="20" class="mr-3">{{ feature.icon }}</v-icon>
                            <span class="text-body-1">{{ feature.text }}</span>
                        </div>
                    </div>

                    <div class="hero-ctas d-flex ga-4 mb-10">
                        <v-btn color="primary" size="large" variant="flat" class="font-weight-bold px-8 elevation-4"
                            rounded="lg" @click="(e) => onNavItemClick(e, kontaktItem)">
                            <v-icon start>mdi-phone</v-icon>
                            Kontaktovat
                        </v-btn>
                        <v-btn color="primary" size="large" variant="outlined" class="font-weight-bold px-8"
                            rounded="lg" @click="(e) => onNavItemClick(e, nasepraceItem)">
                            <v-icon start>mdi-briefcase</v-icon>
                            Naše práce
                        </v-btn>
                    </div>

                    <div class="hero-stats-wrap">
                        <div class="hero-stats d-flex align-center">
                            <div v-for="(stat, index) in stats" :key="stat.label" class="d-flex align-center">
                                <div class="stat-item">
                                    <div class="stat-value text-h5 font-weight-bold text-primary">{{ stat.value }}
                                    </div>
                                    <div class="stat-label text-body-2 text-medium-emphasis">{{ stat.label }}</div>
                                </div>
                                <div v-if="index < stats.length - 1" class="stat-divider"></div>
                            </div>
                        </div>
                    </div>
                </v-col>

                <!-- Image Column -->
                <v-col cols="12" lg="7" class="pa-0 hero-image-col">
                    <v-img src="/hero.webp" alt="Profesionální pokládka podlah" cover height="100vh"
                        class="hero-image" />
                    <div class="hero-image-overlay"></div>
                </v-col>

            </v-row>
        </v-container>

        <!-- ─── MOBILE / TABLET LAYOUT (< 1280px) ─── -->
        <div class="d-lg-none hero-mobile">

            <!-- Image with gradient blend at the bottom -->
            <div class="hero-mobile-image-wrap">
                <v-img src="/hero.webp" alt="Profesionální pokládka podlah" cover class="hero-mobile-img" />
                <div class="hero-mobile-img-overlay"></div>
            </div>

            <!-- Content flows below, seamlessly connected via gradient -->
            <v-container class="hero-mobile-content py-6 px-5">

                <div class="hero-badge mb-5">
                    <v-chip size="small" color="primary" variant="tonal" prepend-icon="mdi-lightning-bolt" label>
                        Rychlé řešení pro váš provoz
                    </v-chip>
                </div>

                <h1 class="hero-title text-h3 font-weight-bold mb-4">
                    Podlahy, které Vás <span class="text-primary">nezastaví</span>
                </h1>

                <p class="hero-subtitle text-body-1 mb-6 text-medium-emphasis">
                   Podlaha, která
                        <span class="text-primary font-weight-bold">vydrží</span> Realizace, která <span
                            class="text-primary font-weight-bold">nezastaví</span> provoz
                </p>

                <!-- Compact feature chips -->
                <div class="d-flex flex-wrap ga-2 mb-8">
                    <v-chip v-for="feature in features" :key="feature.shortText" size="small" variant="tonal"
                        color="primary" :prepend-icon="feature.icon">
                        {{ feature.shortText }}
                    </v-chip>
                </div>

                <!-- Block CTAs -->
                <div class="hero-ctas d-flex flex-column ga-3 mb-8">
                    <v-btn color="primary" size="large" variant="flat" block rounded="lg" class="font-weight-bold"
                        @click="(e) => onNavItemClick(e, kontaktItem)">
                        <v-icon start>mdi-phone</v-icon>
                        Kontaktovat
                    </v-btn>
                    <v-btn color="primary" size="large" variant="outlined" block rounded="lg" class="font-weight-bold"
                        @click="(e) => onNavItemClick(e, nasepraceItem)">
                        <v-icon start>mdi-briefcase</v-icon>
                        Naše práce
                    </v-btn>
                </div>

                <!-- Stats -->
                <div class="hero-stats-wrap hero-mobile-stats">
                    <div v-for="stat in stats" :key="stat.label" class="text-center">
                        <div class="text-h5 font-weight-bold text-primary">{{ stat.value }}</div>
                        <div class="text-caption text-medium-emphasis">{{ stat.label }}</div>
                    </div>
                </div>

            </v-container>
        </div>

    </section>
</template>

<script setup lang="ts">
import { navigationItems, useNavigation } from '~/composables/useNavigation'

const { onNavItemClick } = useNavigation()
const { $gsap } = useNuxtApp()

interface Feature {
    icon: string
    text: string
    shortText: string
}

interface Stat {
    value: string
    label: string
}

// Static data — no ref() needed, these never change
const features: Feature[] = [
    { icon: 'mdi-account-check', text: 'Profesionální a zkušený tým', shortText: 'Profesionální tým' },
    { icon: 'mdi-clock-fast', text: 'Rychlost s kvalitním provedením', shortText: 'Rychlost a kvalita' },
    { icon: 'mdi-shield-check', text: 'Ručíme za kvalitu naší práce', shortText: 'Ručíme za práci' },
    { icon: 'mdi-factory', text: 'Montáž za plného provozu', shortText: 'Za provozu' },
]

const stats: Stat[] = [
    { value: '100%', label: 'Kvalita' },
    { value: '0%', label: 'Prostoje' },
    { value: '100%', label: 'Záruka' },
]

// Smooth-scroll targets (reuses the same GSAP scroll logic as the navbar)
const kontaktItem = navigationItems.find(i => i.to === '#kontakt')!
const nasepraceItem = { text: 'Naše práce', to: '#nase-prace' }

const heroSelectors = ['.hero-badge', '.hero-title', '.hero-subtitle', '.hero-feature-item', '.hero-ctas', '.hero-stats-wrap']

const clearHeroProps = (timer: ReturnType<typeof setTimeout>) => {
    clearTimeout(timer)
    $gsap.set(heroSelectors, { clearProps: 'opacity,transform,y,scale' })
}

let fallbackTimer: ReturnType<typeof setTimeout>

onMounted(() => {
    // Safety net: if animation never completes (slow/restricted network), force elements visible
    fallbackTimer = setTimeout(() => {
        heroSelectors.forEach(sel =>
            document.querySelectorAll(sel).forEach(el => {
                ;(el as HTMLElement).style.opacity = '1'
                ;(el as HTMLElement).style.transform = 'none'
            })
        )
    }, 2500)

    try {
        // Single sequential timeline — no competing CSS class animations
        const tl = $gsap.timeline({
            defaults: { ease: 'power3.out' },
            onComplete: () => clearHeroProps(fallbackTimer),
        })
        tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.4 })
            .from('.hero-title', { y: 40, opacity: 0, duration: 0.7 }, '-=0.1')
            .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.6 }, '-=0.3')
            .from('.hero-feature-item', { y: 20, opacity: 0, duration: 0.4, stagger: 0.1 }, '-=0.3')
            .from('.hero-ctas', { y: 20, opacity: 0, scale: 0.97, duration: 0.4 }, '-=0.2')
            .from('.hero-stats-wrap', { y: 20, opacity: 0, duration: 0.4 }, '-=0.2')
    } catch {
        clearHeroProps(fallbackTimer)
    }
})

onBeforeUnmount(() => clearTimeout(fallbackTimer))
</script>
