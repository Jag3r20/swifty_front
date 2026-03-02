<template>
    <v-container fluid class="py-16 px-4 px-md-8">
        <v-row class="align-center">
            <!-- Text Column -->
            <v-col cols="12" md="5" class="pr-md-8">
                <h2 class="text-h3 text-md-h2 font-weight-bold mb-4">
                    Hotovo za víkend
                </h2>
                <p class="text-body-1 text-grey-darken-1 mb-4">
                    Díky <strong>narychlým epoxidovým</strong> a <strong>polyuretanovým pryskyřicím</strong> 
                    dokážeme realizovat kompletní podlahový systém v rekordním čase – bez kompromisů na kvalitě.
                </p>
                
                <!-- Speed advantages -->
                <v-card class="mb-6 bg-secondary" elevation="0">
                    <v-card-text class="pa-4">
                        <div class="d-flex align-center mb-3">
                            <v-icon color="primary" class="mr-2">mdi-clock-fast</v-icon>
                            <span class="text-subtitle-1 font-weight-bold">Naše rychlé materiály</span>
                        </div>
                        <ul class="text-body-2 text-text pl-4 mb-0" style="list-style: disc;">
                            <li class="mb-1">Narychlé epoxidy – schnutí již od 4 hodin</li>
                            <li class="mb-1">Rychlotuhnoucí polyuretany</li>
                            <li class="mb-1">MMA pryskyřice – pochozí za 1 hodinu</li>
                            <li>Realizace bez prachu</li>
                        </ul>
                    </v-card-text>
                </v-card>
                
                <!-- Layer descriptions with timing -->
                <div class="d-flex flex-column ga-3">
                    <!-- Interactive hint -->
                    <div class="d-flex align-center ga-2 text-caption text-grey-darken-1 mb-1">
                        <v-icon size="small" class="hint-icon">mdi-cursor-default-click-outline</v-icon>
                        <span class="d-none d-md-inline">Najeďte myší pro detail</span>
                        <span class="d-md-none">Klikněte pro detail</span>
                    </div>
                    <div v-for="(layer, index) in layers" :key="layer.name" 
                        class="layer-item pa-3"
                        :class="{ 
                            'layer-item-active': activeLayer === index,
                            'layer-item-hint': index === 0 && activeLayer === null && !hasInteracted
                        }"
                        @mouseenter="handleMouseEnter(index)"
                        @mouseleave="handleMouseLeave"
                        @click="toggleLayer(index)">
                        <div class="d-flex align-center">
                            <v-avatar :color="layer.color" size="40" class="mr-3 flex-shrink-0">
                                <span class="text-white font-weight-bold">{{ index + 1 }}</span>
                            </v-avatar>
                            <div class="flex-grow-1">
                                <div class="d-flex align-center justify-space-between">
                                    <div class="text-subtitle-2 font-weight-bold">{{ layer.name }}</div>
                                    <div class="d-flex align-center ga-2">
                                        <v-chip size="x-small" :color="layer.color" variant="tonal" class="font-weight-bold">
                                            <v-icon start size="x-small">mdi-lightning-bolt</v-icon>
                                            {{ layer.fastTime }}
                                        </v-chip>
                                        <v-icon 
                                            size="small" 
                                            class="d-md-none expand-icon"
                                            :class="{ 'expand-icon-rotated': activeLayer === index }">
                                            mdi-chevron-down
                                        </v-icon>
                                    </div>
                                </div>
                                <div class="text-caption text-grey-darken-1">{{ layer.description }}</div>
                            </div>
                        </div>
                        
                        <!-- Expandable details for mobile only -->
                        <v-expand-transition>
                            <div v-if="activeLayer === index && isMobile" class="layer-details mt-3 pt-3">
                                <div class="d-flex justify-space-between align-center">
                                    <div class="d-flex align-center ga-2">
                                        <v-icon size="small" color="primary">mdi-lightning-bolt</v-icon>
                                        <span class="text-body-2">Rychlé vytvrzení:</span>
                                    </div>
                                    <span class="text-body-2 font-weight-bold text-primary">{{ layer.fastTime }}</span>
                                </div>
                                <div class="d-flex justify-space-between align-center mt-2">
                                    <div class="d-flex align-center ga-2">
                                        <v-icon size="small" color="grey">mdi-clock-outline</v-icon>
                                        <span class="text-body-2">Doba bez urychlení:</span>
                                    </div>
                                    <span class="text-body-2 font-weight-bold text-grey-darken-1">{{ layer.normalTime }}</span>
                                </div>
                            </div>
                        </v-expand-transition>
                    </div>
                </div>
                
                <!-- Total time comparison -->
                <v-card class="mt-6" elevation="2">
                    <v-card-text class="pa-4">
                        <div class="d-flex justify-space-between align-center">
                            <div class="text-center flex-grow-1">
                                <div class="text-caption text-grey-darken-1 mb-1">S narychlením</div>
                                <div class="text-h5 font-weight-bold text-primary">24–48h</div>
                            </div>
                            <v-divider vertical class="mx-4"></v-divider>
                            <div class="text-center flex-grow-1">
                                <div class="text-caption text-grey-darken-1 mb-1">Bez urychlení</div>
                                <div class="text-h5 font-weight-bold text-grey-darken-2">5–7 dní</div>
                            </div>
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
                            class="layer-label overflow-visible"
                            :class="{ 
                                'layer-label-active': activeLayer === index,
                                'layer-label-dimmed': activeLayer !== null && activeLayer !== index
                            }"
                            :style="{ 
                                top: labelPositions[index].y + 'px',
                                zIndex: activeLayer === index ? 100 : (layers.length - index)
                            }"
                            @mouseenter="activeLayer = index"
                            @mouseleave="activeLayer = null">
                            <!-- Connector line with animated dot -->
                            <div class="label-connector" :style="{ width: labelPositions[index].lineWidth + 'px' }">
                                <div class="connector-line" :style="{ background: layer.color, width: '100%' }"></div>
                                <div class="connector-dot" :style="{ background: layer.color, boxShadow: `0 0 10px ${layer.color}` }"></div>
                            </div>
                            <!-- Label card -->
                            <div class="label-card" :style="{ '--layer-color': layer.color }">
                                <div class="label-card-inner">
                                    <div class="layer-number" :style="{ background: layer.color }">{{ index + 1 }}</div>
                                    <div class="label-text">
                                        <div class="layer-name">{{ layer.name }}</div>
                                        <div class="timing-row">
                                            <span class="fast-time">
                                                <v-icon size="12" color="primary">mdi-lightning-bolt</v-icon>
                                                {{ layer.fastTime }}
                                            </span>
                                            <transition name="slide-fade">
                                                <span v-if="activeLayer === index && layer.normalTime" class="normal-time">
                                                    <v-icon size="12">mdi-clock-outline</v-icon>
                                                    {{ layer.normalTime }}
                                                </span>
                                            </transition>
                                        </div>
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

const threeContainer = ref<HTMLElement | null>(null)
const activeLayer = ref<number | null>(null)
const hasInteracted = ref(false)
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1024)

const isMobile = computed(() => windowWidth.value < 960)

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
        description: 'Ochranný lak s UV filtrem',
        fastTime: '2h',
        normalTime: '24h',
    },
    {
        name: 'Epoxidová vrstva',
        color: '#4CAF50',
        description: 'Hlavní nosná vrstva 2-3mm',
        fastTime: '4-6h',
        normalTime: '2-3 dny',
    },
    {
        name: 'Základní nátěr',
        color: '#2196F3',
        description: 'Penetrace a adhezní můstek',
        fastTime: '2h',
        normalTime: '12-24h',
    },
    {
        name: 'Podkladní beton',
        color: '#757575',
        description: 'Připravený betonový základ',
        fastTime: 'příprava',
        normalTime: undefined,
    },
])

onMounted(() => {
    window.addEventListener('resize', () => { windowWidth.value = window.innerWidth }, { passive: true })
    init()
})

onBeforeUnmount(() => {
    cleanup()
})
</script>
