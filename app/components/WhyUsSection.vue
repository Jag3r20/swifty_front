<template>
    <div>
        <SectionTitle title="Proč My" />

        <v-container fluid class="px-4 px-md-8 px-lg-16 pb-16" id="proc-my">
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
                                <v-card-title class="pa-0 mb-3 d-flex flex-row card-title">
                                    <span class="text-background">{{ card.title }}</span>
                                    <v-spacer></v-spacer>
                                    <v-icon color="background" size="large">
                                        {{ card.icon }}
                                    </v-icon>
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
                            Slova nestačí? Uděláme vám zkušební vzorek přímo ve vašem provozu.
                            <span class="d-none d-md-inline"><br></span>
                            <span class="d-md-none"> </span>
                            Ověříte si kvalitu na vlastní oči.
                        </span>
                    </v-col>
                    <v-col cols="12" md="4" class="d-flex justify-center justify-md-end align-center mt-4 mt-md-0">
                        <v-btn color="white" class="font-weight-bold text-uppercase cta-sample-btn" size="x-large" block
                            :class="{ 'text-h6': $vuetify.display.mdAndUp, 'text-body-1': $vuetify.display.smAndDown }"
                            @click="(e: Event) => onNavItemClick(e, kontaktItem)">
                            Chci vzorek zdarma
                        </v-btn>
                    </v-col>
                </v-row>
            </v-sheet>
        </v-container>
    </div>
</template>

<script setup lang="ts">
import { useGsapAnimation } from '~/composables/useGsapAnimation'
import { navigationItems, useNavigation } from '~/composables/useNavigation'

const { $gsap } = useNuxtApp()
const { staggerIn } = useGsapAnimation()
const { onNavItemClick } = useNavigation()
const kontaktItem = navigationItems.find(i => i.to === '#kontakt')!

onMounted(() => {
    staggerIn('.info-card', { trigger: '#proc-my' })
})

const cards = ref([
    {
        title: 'BEZ OMEZENÍ',
        icon: 'mdi-cancel',
        content: 'Pracujeme, zatímco vy fungujete dál. Montáž plánujeme tak, aby váš provoz nemusel stát.',
    },
    {
        title: 'RYCHLOST',
        icon: 'mdi-lightning-bolt',
        content: 'Díky naší technologii narychlení realizujeme podlahy v rekordním čase.',
    },
    {
        title: 'KVALITA',
        icon: 'mdi-wall',
        content: 'Každý detail má své místo. Používáme kvalitní materiály, dbáme na precizní zpracování a za výsledek ručíme.',
    },
    {
        title: 'SPOLUPRÁCE',
        icon: 'mdi-hand-heart',
        content: 'Záleží nám na tom, abyste byli spokojení. Nasloucháme a hledáme nejlepší řešení společně s vámi.',
    },
])

const onCardHover = (event: MouseEvent) => {
    const card = event.currentTarget as HTMLElement
    $gsap.to(card, {
        scale: 1.02,
        rotateZ: 1,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto',
    })
}

const onCardUnhover = (event: MouseEvent) => {
    const card = event.currentTarget as HTMLElement
    $gsap.to(card, {
        scale: 1,
        rotateZ: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto',
    })
}
</script>
