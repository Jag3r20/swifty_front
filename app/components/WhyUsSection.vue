<template>
    <div>
        <SectionTitle title="Proč My" />
        
        <v-container fluid class="px-16 pb-16" id="proc-my">
            <v-row class="align-center">
                <v-col cols="12" md="6" class="d-flex flex-column justify-center">
                    <h4 class="text-primary text-h3 mb-2">PROČ SWIFTY</h4>
                    <h2 class="text-h2 font-weight-bold">CO Z NÁS DĚLÁ VAŠI PRVNÍ VOLBU</h2>
                </v-col>
                
                <v-col cols="12" md="6">
                    <v-row>
                        <v-col v-for="(card, index) in cards" :key="card.title" cols="12" sm="6"
                            :class="index % 2 === 1 ? 'py-3 mt-sm-8' : 'py-3'">
                            <v-card color="secondary" flat @mouseenter="onCardHover" @mouseleave="onCardUnhover"
                                class="info-card pa-4 position-relative overflow-hidden">
                                <v-icon color="background" size="large" class="card-icon-top-right">
                                    {{ card.icon }}
                                </v-icon>
                                <v-card-title class="pa-0 mb-3">
                                    <span class="text-background">{{ card.title }}</span>
                                </v-card-title>
                                <v-card-text class="pa-0 text-text text-subtitle-1 card-content">
                                    {{ card.content }}
                                </v-card-text>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
            
            <!-- Mobile scroll cue -->
            <v-row justify="center" class="d-md-none mt-8">
                <v-col cols="auto" class="text-center">
                    <div class="scroll-cue-mobile">
                        <v-icon color="primary" size="20">mdi-chevron-down</v-icon>
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <!-- CTA Banner -->
        <v-container fluid class="pt-10 px-0">
            <v-sheet color="surface" class="py-8 py-md-12 px-4">
                <v-row class="align-center mx-0 mx-md-8">
                    <v-col cols="12" md="8" class="text-center text-md-left">
                        <h3 class="text-h5 text-md-h4 font-weight-bold mb-3 mb-md-2 text-uppercase">
                            Nevěříte? Zkuste to <span class="text-primary">ZDARMA</span>
                        </h3>
                        <span class="text-body-2 text-md-body-1 text-grey d-block">
                            Chápeme, že papír snese všechno. Proto vám nabízíme aplikaci
                            zkušebního vzorku (do 10 m²) přímo ve vašem provozu.
                            <span class="d-none d-md-inline"><br></span>
                            <span class="d-md-none"> </span>
                            Sami si ověříte kvalitu a rychlost.
                        </span>
                    </v-col>
                    <v-col cols="12" md="4" class="d-flex justify-center justify-md-end align-center mt-4 mt-md-0">
                        <v-btn color="white" class="font-weight-bold text-uppercase cta-sample-btn" size="x-large" block
                            :class="{ 'text-h6': $vuetify.display.mdAndUp, 'text-body-1': $vuetify.display.smAndDown }">
                            Chci vzorek zdarma
                        </v-btn>
                    </v-col>
                </v-row>
            </v-sheet>
        </v-container>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const { $gsap } = useNuxtApp();

const cards = ref([
    {
        title: 'BEZ OMEZENÍ',
        icon: 'mdi-cancel',
        content: 'Pracujeme, zatímco vy fungujete dál.\nMontáž plánujeme tak, aby váš provoz nemusel stát.'
    },
    {
        title: 'RYCHLOST',
        icon: 'mdi-lightning-bolt',
        content: 'Díky naší technologii narychlení realizujeme podlahy v rekordním čase.'
    },
    {
        title: 'KVALITA',
        icon: 'mdi-wall',
        content: 'Každý detail má své místo. Používáme kvalitní materiály, dbáme na precizní zpracování a na výsledek dáváme záruku 5 let.'
    },
    {
        title: 'SPOLUPRÁCE',
        icon: 'mdi-hand-heart',
        content: 'Záleží nám na tom, abyste byli spokojení.\nNasloucháme a hledáme nejlepší řešení společně s vámi.'
    }
]);

const onCardHover = (event) => {
    const card = event.currentTarget;
    $gsap.to(card, {
        scale: 1.02,
        rotateZ: 1,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto',
    });
};

const onCardUnhover = (event) => {
    const card = event.currentTarget;
    $gsap.to(card, {
        scale: 1,
        rotateZ: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto',
    });
};
</script>

<style scoped>
.info-card {
    box-shadow: 10px 10px 0 rgb(var(--v-theme-primary)) !important;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
    overflow: hidden;
}

.info-card::before {
    content: '';
    position: absolute;
    inset: 0 auto 0 -100%;
    width: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s ease;
}

.info-card:hover::before {
    left: 100%;
}

.card-icon-top-right {
    position: absolute;
    top: 16px;
    right: 16px;
}

.scroll-cue-mobile {
    animation: scrollBounce 2s ease-in-out infinite;
    display: flex;
    align-items: center;
    justify-content: center;
}

@keyframes scrollBounce {

    0%,
    100% {
        transform: translateY(0);
        opacity: 0.8;
    }

    50% {
        transform: translateY(8px);
        opacity: 1;
    }
}

.cta-sample-btn {
    min-width: 280px;
    height: 70px;
}

@media (max-width: 959px) {
    .cta-sample-btn {
        height: 56px;
    }
}

@media (max-width: 599px) {
    .cta-sample-btn {
        height: 48px;
    }
}
</style>
