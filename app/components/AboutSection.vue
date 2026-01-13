<template>
    <div>
        <SectionTitle title="O-Nás" />
        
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
                        TOHLE JSME MY
                    </h3>
                    <p class="text-body-1 text-md-h6 mb-6 mb-md-8 about-us-text-1">
                        Za každou podlahou, kterou děláme, stojí lidé, kteří svou práci berou vážně. Máme rádi, když
                        všechno běží hladce — <span class="text-primary">bez zdržení, bez stresu, bez omezení</span>.
                        Věříme, že kvalitní výsledek vzniká tehdy, když si rozumíme s vámi i mezi sebou. Proto stavíme na
                        otevřené komunikaci a poctivé práci od začátku až do předání.
                    </p>
                    
                    <v-list class="bg-transparent pa-0">
                        <v-list-item v-for="item in features" :key="item" class="pa-0 mb-2">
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
                        PROČ SI VYBRAT NÁS
                    </h3>
                    <p class="text-body-1 text-md-h6 mb-6 mb-md-8 about-us-text-2">
                        Věříme, že dobrá práce začíná poctivým přístupem. Nejde jen o samotnou podlahu, ale o celý proces
                        – od prvního kontaktu až po poslední detail. Každý projekt bereme osobně, protože víme, že i malá
                        zakázka může mít velký dopad. S námi získáte jistotu, že všechno proběhne <span
                            class="text-primary">včas, čistě a bez zbytečných starostí</span>.
                    </p>
                    
                    <v-list class="bg-transparent pa-0">
                        <v-list-item v-for="item in features" :key="item" class="pa-0 mb-2">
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

<script setup>
import { ref, computed } from 'vue';
import { useDisplay } from 'vuetify';

const display = useDisplay();

const features = ref([
    'Individuální přístup ke každému projektu',
    'Důraz na kvalitu materiálů i zpracování',
    'Realizace bez zbytečných prostojů',
    'Férová komunikace a dodržení domluvených termínů',
    'Spokojenost zákazníka na prvním místě'
]);

const mobileHeight = computed(() => display.mdAndUp.value ? 600 : 400);
const imageClass = computed(() => display.mdAndUp.value ? 'd-none d-md-block' : 'd-md-none');
</script>

<style scoped>
.small-image-overlay {
    position: absolute;
    top: 50%;
    right: -50px;
    transform: translateY(-50%);
    z-index: 2;
    width: 60%;
}

.small-image-overlay-left {
    position: absolute;
    top: 50%;
    left: -50px;
    transform: translateY(-50%);
    z-index: 2;
    width: 60%;
}

.white-outline {
    border: 20px solid rgb(var(--v-theme-background));
}

@media (max-width: 960px) {
    .small-image-overlay {
        right: -30px;
        width: 50%;
    }

    .small-image-overlay-left {
        left: -30px;
        width: 50%;
    }
}
</style>
