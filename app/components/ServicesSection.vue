<template>
    <v-container fluid class="py-16 px-4 px-md-8">
        <v-row class="align-center">
            <!-- Text Column -->
            <v-col cols="12" md="5" class="pr-md-8">
                <h2 class="text-h3 text-md-h2 font-weight-bold mb-4">
                    Hotovo může být i za <span class="text-primary">dva dny</span>
                </h2>
                <p class="text-body-1 text-grey-darken-1 mb-4">
                    Díky <strong>narychleným pryskyřicím</strong>
                    dokážeme realizovat kompletní podlahový systém v rekordním čase – bez kompromisů na kvalitě.
                </p>

                <!-- Speed advantages -->
                <div class="services-materials-card mb-6 pa-4">
                    <div class="d-flex align-center justify-space-between mb-3">
                        <span class="text-caption font-weight-bold text-uppercase text-grey-darken-1"
                            style="letter-spacing: 0.08em;">Tvrdnutí podlahových vrstev</span>
                        <v-icon size="18" color="primary">mdi-lightning-bolt</v-icon>
                    </div>
                    <div class="d-flex flex-column flex-wrap ga-2 mb-3">
                        <div v-for="material in materials" :key="material.name" class="services-material-chip">
                            <span class="services-material-chip-time" :style="{ background: material.color }">{{
                                material.time }}</span>
                            <span class="text-caption">{{ material.name }}</span>
                        </div>
                    </div>
                    <div class="d-flex justify-end align-center ga-1">
                        <v-icon size="12" color="grey">mdi-thermometer</v-icon>
                        <span class="text-caption text-grey" style="font-size: 0.7rem;">v závislosti na teplotě</span>
                    </div>
                </div>

                <!-- Layer descriptions with timing -->
                <div class="d-flex flex-column ga-3">
                    <!-- Interactive hint -->
                    <div class="d-flex align-center ga-2 text-caption text-grey-darken-1 mb-1">
                        <span class="d-none d-md-inline"> <v-icon size="small"
                                class="hint-icon">mdi-cursor-default-click-outline</v-icon>
                            Najeďte myší pro detail</span>
                    </div>
                    <div v-for="(layer, index) in layers" :key="layer.name" class="layer-item pa-3" :class="{
                        'layer-item-active': activeLayer === index,
                        'layer-item-hint': index === 0 && activeLayer === null && !hasInteracted
                    }" @mouseenter="handleMouseEnter(index)" @mouseleave="handleMouseLeave"
                        @click="toggleLayer(index)">
                        <div class="d-flex align-center">
                            <v-avatar :color="layer.color" size="40" class="mr-3 flex-shrink-0">
                                <span class="text-white font-weight-bold">{{ index + 1 }}</span>
                            </v-avatar>
                            <div class="flex-grow-1">
                                <div class="d-flex align-center justify-space-between">
                                    <div class="text-subtitle-2 font-weight-bold">{{ layer.name }}</div>
                                    <div class="d-flex align-center ga-2">
                                    </div>
                                </div>
                                <div class="text-caption text-grey-darken-1">{{ layer.description }}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Total time comparison -->
                <v-card ref="speedCard" class="mt-6 services-speed-card" elevation="2">
                    <v-card-text class="pa-3">
                        <div class="d-flex align-stretch ga-3">
                            <!-- Fast side — dominant panel -->
                            <div ref="fastValue" class="services-speed-fast flex-grow-1">
                                <div class="text-caption font-weight-medium mb-1 services-speed-fast-label">S narychlením</div>
                                <div class="text-h3 font-weight-black text-primary services-speed-fast-value">24–48h</div>
                                <div class="services-speed-flash"></div>
                            </div>
                            <!-- Slow side — subordinate -->
                            <div ref="slowValue" class="services-speed-slow d-flex flex-column justify-center align-center">
                                <div class="text-caption text-grey mb-1">Bez urychlení</div>
                                <div class="text-h6 font-weight-regular text-grey-darken-1">4–5 dní</div>
                            </div>
                        </div>
                        <div class="d-flex justify-end align-center text-primary ga-1 mt-2">
                            <v-icon ref="boltIcon" size="14" color="primary">mdi-lightning-bolt</v-icon>
                            <span class="text-caption">při 200m²</span>
                        </div>
                    </v-card-text>
                </v-card>
            </v-col>

            <!-- 3D Model Column - hidden on mobile -->
            <v-col cols="12" md="7" class="position-relative d-none d-md-block">
                <div ref="threeContainer" class="three-container overflow-visible">
                    <!-- Layer Labels Overlay -->
                    <div class="layer-labels position-absolute overflow-visible">
                        <div v-for="(layer, index) in layers" :key="'label-' + index"
                            class="layer-label overflow-visible" :class="{
                                'layer-label-active': activeLayer === index,
                                'layer-label-dimmed': activeLayer !== null && activeLayer !== index
                            }" :style="{
                                top: labelPositions[index].y + 'px',
                                zIndex: activeLayer === index ? 100 : (layers.length - index)
                            }" @mouseenter="activeLayer = index" @mouseleave="activeLayer = null">
                            <!-- Connector line with animated dot -->
                            <div class="label-connector" :style="{ width: labelPositions[index].lineWidth + 'px' }">
                                <div class="connector-line" :style="{ background: layer.color, width: '100%' }"></div>
                                <div class="connector-dot"
                                    :style="{ background: layer.color, boxShadow: `0 0 10px ${layer.color}` }"></div>
                            </div>
                            <!-- Label card -->
                            <div class="label-card" :style="{ '--layer-color': layer.color }">
                                <div class="label-card-inner">
                                    <div class="layer-number" :style="{ background: layer.color }">{{ index + 1 }}</div>
                                    <div class="label-text">
                                        <div class="layer-name">{{ layer.name }}</div>
                                    </div>
                                </div>
                                <!-- Glow effect on hover -->
                                <div class="label-glow" :style="{ background: layer.color }"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup lang="ts">
import { useThreeJsScene } from '~/composables/useThreeJsScene'
import { ANIM } from '~/constants/animations'

const threeContainer = ref<HTMLElement | null>(null)
const speedCard = ref<{ $el: HTMLElement } | null>(null)
const fastValue = ref<HTMLElement | null>(null)
const slowValue = ref<HTMLElement | null>(null)
const boltIcon = ref<{ $el: HTMLElement } | null>(null)
const activeLayer = ref<number | null>(null)
const hasInteracted = ref(false)
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1024)

const isMobile = computed(() => windowWidth.value < 960)

const materials = [
    { name: 'Narychlé epoxidy', time: '2–4h', color: '#4CAF50' },
    { name: 'Narychlené polyuretany', time: '2h', color: '#2196F3' },
    { name: 'MMA pryskyřice', time: '1h', color: '#FF7E47' },
]

const { labelPositions, init, cleanup } = useThreeJsScene(threeContainer, activeLayer)

const handleMouseEnter = (index: number) => {
    if (!isMobile.value) {
        hasInteracted.value = true
        activeLayer.value = index
    }
}

const handleMouseLeave = () => {
    if (!isMobile.value) activeLayer.value = null
}

const toggleLayer = (index: number) => {
    hasInteracted.value = true
    activeLayer.value = activeLayer.value === index ? null : index
}

const layers = ref([
    {
        name: 'Finální vrstva',
        color: '#FF7E47',
        description: 'Ochranný lak a barva',
    },
    {
        name: 'Nosná vrstva',
        color: '#4CAF50',
        description: 'Hlavní nosná vrstva materiálu',
    },
    {
        name: 'Penetrační nátěr',
        color: '#2196F3',
        description: 'Penetrace a adhezní můstek',
    },
    {
        name: 'Podkladní beton',
        color: '#757575',
        description: 'Připravený betonový základ',
    },
])

onMounted(() => {
    window.addEventListener('resize', () => { windowWidth.value = window.innerWidth }, { passive: true })
    init()

    const { $gsap } = useNuxtApp()

    $gsap.set(fastValue.value, { opacity: 0, x: -30 })
    $gsap.set(slowValue.value, { opacity: 0, y: 10 })
    $gsap.set('.services-speed-flash', { opacity: 0 })
    if (boltIcon.value?.$el) $gsap.set(boltIcon.value.$el, { opacity: 0, scale: 0.3 })

    const tl = $gsap.timeline({
        scrollTrigger: { trigger: speedCard.value?.$el, start: ANIM.scrollStart.normal, once: true },
    })

    tl.to(fastValue.value, { opacity: 1, x: 0, duration: 0.6, ease: ANIM.ease.enter })
    if (boltIcon.value?.$el) {
        tl.to(boltIcon.value.$el, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '<')
    }
    tl.to('.services-speed-flash', { opacity: 1, duration: 0.15, ease: 'power2.in' }, '>-0.1')
    tl.to('.services-speed-flash', { opacity: 0, duration: 0.4, ease: 'power2.out' })
    tl.to(slowValue.value, { opacity: 1, y: 0, duration: 0.5, ease: ANIM.ease.enter }, '<0.1')
})

onBeforeUnmount(() => {
    cleanup()
})
</script>
