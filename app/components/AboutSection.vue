<template>
    <div>
        <SectionTitle title="O Nás" />
        
        <v-container fluid id="o-nas" class="px-4 px-md-16">
            <!-- First Section -->
            <v-row class="mt-6 mb-8 mb-md-16 align-center justify-center flex-column-reverse flex-md-row">
                <v-col cols="12" md="5" class="position-relative mt-6 mt-md-0">
                    <div class="position-relative">
                        <v-img src="/bratislava/img3.webp" alt="Main about image" cover :height="mobileHeight"
                            :class="imageClass"></v-img>
                        <div class="small-image-overlay d-none d-md-block">
                            <v-img src="/bratislava/img4.webp" alt="Overlay image" cover height="300"
                                class="white-outline"></v-img>
                        </div>
                    </div>
                </v-col>
                
                <v-spacer class="d-none d-md-block"></v-spacer>
                
                <v-col cols="12" md="6">
                    <h3 class="text-h4 text-md-h2 font-weight-bold mb-4 mb-md-6 about-us-title-1">
                        RYCHLE A BEZ OMEZENÍ
                    </h3>
                    <p class="text-body-1 text-md-h6 mb-6 mb-md-8 about-us-text-1">
                        Jsme tým, který staví na dvou věcech — <span class="text-primary">rychlosti a spolehlivosti</span>.
                        Každou zakázku plánujeme tak, aby váš provoz běžel dál bez omezení.
                        Od prvního kontaktu po předání — jasně, rychle, bez zbytečností.
                    </p>
                    
                    <v-list class="bg-transparent pa-0">
                        <v-list-item v-for="item in featuresSpeed" :key="item" class="pa-0 mb-2">
                            <template v-slot:prepend>
                                <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                            </template>
                            <v-list-item-title class="text-body-1">{{ item }}</v-list-item-title>
                        </v-list-item>
                    </v-list>
                </v-col>
            </v-row>

            <!-- Second Section -->
            <v-row class="mt-6 mb-8 mb-md-16 align-center justify-center">
                <v-col cols="12" md="6">
                    <h3 class="text-h4 text-md-h2 font-weight-bold mb-4 mb-md-6 about-us-title-2">
                        NÁŠ PŘÍSTUP
                    </h3>
                    <p class="text-body-1 text-md-h6 mb-6 mb-md-8 about-us-text-2">
                        Férový přístup, jasné termíny. Realizace proběhne <span
                            class="text-primary">včas a bez kompromisů</span> — ať je to 50 m² nebo celá hala.
                    </p>
                    
                    <v-list class="bg-transparent pa-0">
                        <v-list-item v-for="item in featuresApproach" :key="item" class="pa-0 mb-2">
                            <template v-slot:prepend>
                                <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                            </template>
                            <v-list-item-title class="text-body-1">{{ item }}</v-list-item-title>
                        </v-list-item>
                    </v-list>
                </v-col>
                
                <v-spacer class="d-none d-md-block"></v-spacer>
                
                <v-col cols="12" md="5" class="position-relative mt-6 mt-md-0">
                    <div class="position-relative">
                        <v-img src="/bratislava/img2.webp" alt="Main about image" cover :height="mobileHeight"
                            :class="imageClass"></v-img>
                        <div class="small-image-overlay-left d-none d-md-block">
                            <v-img src="/bratislava/img1.webp" alt="Overlay image" cover height="300"
                                class="white-outline"></v-img>
                        </div>
                    </div>
                </v-col>
            </v-row>
        </v-container>
    </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useDisplay } from 'vuetify'
import { useGsapAnimation } from '~/composables/useGsapAnimation'

const display = useDisplay()
const { slideFrom } = useGsapAnimation()

onMounted(() => {
    slideFrom('.about-us-title-1', 'right')
    slideFrom('.about-us-title-2', 'left')
    slideFrom('.about-us-text-1', 'right', { delay: 0.2 })
    slideFrom('.about-us-text-2', 'left', { delay: 0.2 })
})

const featuresSpeed = ref([
    'Realizace bez zbytečných prostojů',
    'Práce za plného provozu',
    'Rychleschnoucí materiály místo klasických technologií',
    'Jasný termín a férová cena od první kalkulace',
    'Ručíme za práci i materiál',
])

const featuresApproach = ref([
    'Osobní přístup ke každé zakázce',
    'Přímá komunikace bez prostředníků',
    'Transparentní kalkulace bez skrytých nákladů',
    'Zkušený tým s praxí v průmyslových provozech',
    'Dodržení domluvených termínů',
])

const mobileHeight = computed(() => display.mdAndUp.value ? 600 : 400)
const imageClass = computed(() => display.mdAndUp.value ? 'd-none d-md-block' : 'd-md-none')
</script>
