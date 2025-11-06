<template>
    <v-container fluid class="pa-0" id="hero">
        <v-parallax src="/fotecky/PSO.png" max-height="100vh">
            <v-row class="d-flex flex-row align-center justify-center h-100 pa-4">
                <v-col>
                    <v-card variant="text" elevation="0" rounded="0" class="text-left">
                        <h1 class="text-h1 font-weight-bold text-primary">Podlahy Swifty</h1>
                        <h2 class="text-h2 ">Podlaha, která vydrží. realizace, která nezastaví váš provoz.</h2>
                    </v-card>
                </v-col>
                <v-col>
                    <v-avatar size="700" style="position: absolute; bottom: -110px; right: -110px; z-index: 1;">
                        <v-img src="/fotecky/SP.png" alt="Hero Circle"></v-img>
                    </v-avatar>
                </v-col>
            </v-row>
        </v-parallax>
    </v-container>
    <v-container fluid class="pa-0 ma-0 pt-8">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-4 px-16">
                    <v-card-title class="text-h5 font-weight-bold">
                        <span>Průběh spolupráce</span>
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-container fluid class="pa-0" id="prubeh-spoluprace">
        <v-row class="my-16">
            <v-col cols="12" md="4" class="text-center">
                <v-avatar size="300" class="mb-4 avatar-shadow" color="primary">
                    <v-img src="/fotecky/LP.png" alt="Domluva"></v-img>
                </v-avatar>
                <div class="mt-4">
                    <h3>Domluva</h3>
                    <p>Společně doladíme detaily a očekávání</p>
                </div>
            </v-col>
            <v-col cols="12" md="4" class="text-center">
                <v-avatar size="300" class="mb-4 avatar-shadow" color="primary">
                    <v-img src="/fotecky/SP2.png" alt="Provádíme"></v-img>
                </v-avatar>
                <div class="mt-4">
                    <h3>Provedení</h3>
                    <p>Postaráme se o kvalitní realizaci podle dohody</p>
                </div>

            </v-col>
            <v-col cols="12" md="4" class="text-center">
                <v-avatar size="300" class="mb-4 avatar-shadow" color="primary">
                    <v-img src="/fotecky/OSHP.png" alt="Předání"></v-img>
                </v-avatar>
                <div class="mt-4">
                    <h3>Předání</h3>
                    <p>Hotový výsledek odevzdáme včas a připravený k použití</p>
                </div>

            </v-col>
        </v-row>
        <v-row justify="center" class="mt-6">
            <v-btn color="primary" rounded size="x-large" class="text-center" href="#kontakt">
                Začít<br>Spolupráci
            </v-btn>
        </v-row>
    </v-container>

    <!-- Moje poznámky
        hero jsem upravil tak aby to fungovalo zatím si s tím nedělej tolik starosti
        možná to budeme nějak měnit zkus se soutředit na ostatní části stránky.
        Nepoužívat barvy na tvrdo!!!!!!(tzn. nepiš hex kód barvy, ale pužíj přímo primary, secondary atd.)
        Nepužívat inline styly!!!!!!!! (tzn. nepiš style="něco: něco", ale použij třídy nebo scoped css,
        ale jen když je to nutné jinak si vystačíš s třídami které jsou BUILD IN VE VUETIFY)
        opravit od mé poznámky tzn. všechno co je pod tímto komentářem
        taky si prosím oprav nadpisy sekcí tak aby byly mimo container sekce
        pod tímto máš správnou verzi jak by to mělo vypadat jen teda ten nadpis zbytek opravit
    -->
    <v-container fluid class="pa-0 ma-0 pt-16">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-4 px-16">
                    <v-card-title class="text-h5 font-weight-bold">
                        <span>Proč My</span>
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-container class="pa-0" style="max-width: 100%; width: 100vw; margin: 0; position: relative;" id="proc-my">
        <div style="padding: 80px 10% 60px 10%;">
            <v-row>
                <v-col cols="12" md="6">
                    <h4 style="color: #FF7E47;">Smaller Title</h4>
                    <h2 style="font-size: 2.5rem; font-weight: bold; color: #000000;">Larger Title</h2>
                </v-col>
                <v-col cols="12" md="6">
                    <v-row>
                        <v-col cols="12" md="6" v-for="card in infoCards" :key="card.title">
                            <v-card outlined
                                style="box-shadow: 0px 4px 10px rgba(255, 126, 71, 0.8); border: 1px solid #FF7E47;">
                                <v-card-title>
                                    <v-icon>{{ card.icon }}</v-icon>
                                    <span style="margin-left: 10px;">{{ card.title }}</span>
                                </v-card-title>
                                <v-card-text>
                                    {{ card.content }}
                                </v-card-text>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>
        </div>
    </v-container>
    <v-container fluid class="pa-0 ma-0">
        <v-container fluid class="pa-0 ma-0 pt-16">
            <v-row>
                <v-col class="d-flex flex-row align-start justify-start">
                    <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-4 px-16">
                        <v-card-title class="text-h5 font-weight-bold">
                            <span>Naše Práce</span>
                        </v-card-title>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
        <v-row class="mb-8">
            <v-col cols="12" class="text-center">
                <h2 class="text-h2 font-weight-bold text-on-surface">Co nabízíme</h2>
                <h4 class="text-primary text-h6 mb-2">Od oprav až po výstavbu nových podlah</h4>
            </v-col>
        </v-row>
        <div class="px-4">
            <div class="d-flex overflow-x-auto pb-4"
                style="gap: 20px; scroll-behavior: smooth; scrollbar-width: thin; scrollbar-color: #FF7E47 #F5F5F5; max-width: 1120px; margin: 0 auto;">
                <div v-for="project in projects" :key="project.id" class="flex-shrink-0"
                    style="width: 360px; min-width: 350px;">
                    <v-card elevation="4" rounded="lg" class="project-card">
                        <v-img :src="project.image" :alt="project.title" height="300" cover class="project-image">
                            <template v-slot:placeholder>
                                <div class="d-flex align-center justify-center fill-height">
                                    <v-progress-circular color="primary" indeterminate></v-progress-circular>
                                </div>
                            </template>
                            <div class="position-absolute bottom-0 left-0 pa-4">
                                <h3 class="text-h5 font-weight-bold"
                                    style="color: #FFFFFF; text-shadow: 2px 2px 4px rgba(0,0,0,0.7);">
                                    {{ project.title }}
                                </h3>
                            </div>
                        </v-img>
                    </v-card>
                </div>
            </div>
        </div>
    </v-container>
    <v-container fluid class="pa-0 ma-0">
        <v-container fluid class="pa-0 ma-0 pt-16">
            <v-row>
                <v-col class="d-flex flex-row align-start justify-start">
                    <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-4 px-16">
                        <v-card-title class="text-h5 font-weight-bold">
                            <span>O-Nás</span>
                        </v-card-title>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
        <v-container class="py-16">
            <v-row class="mb-12">
                <v-col cols="12" class="text-center">
                    <h2 class="text-h1 font-weight-bold mb-6" style="color: #000000;">Tohle jsme my</h2>
                    <p class="text-h6 mx-auto" style="max-width: 800px; line-height: 1.6; color: #000000;">
                        Za každou podlahou, kterou děláme, stojí lidé, kteří svou práci berou vážně. máme rádi, když
                        všechno
                        běží hladce - bez zdržení, bez stresu, bez omezení. Věříme, žekvalitní výsledek vzniká tehdy,
                        když
                        si rozumíme s vámi i mezi sebou. Proto stavíme na otevřené komunikaci a poctivé práci od začátku
                        až
                        do předání.
                    </p>
                </v-col>
            </v-row>
            <v-row class="justify-center">
                <v-col cols="12" md="5" v-for="(image, index) in additionalImages" :key="index" class="mb-6">
                    <v-card elevation="4" rounded="lg">
                        <v-img :src="image.src" :alt="image.alt" height="300" cover>
                            <template v-slot:placeholder>
                                <div class="d-flex align-center justify-center fill-height">
                                    <v-progress-circular color="primary" indeterminate></v-progress-circular>
                                </div>
                            </template>
                        </v-img>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
    </v-container>

</template>

<script>
export default {
    data() {
        return {
            infoCards: [
                { title: 'Card 1', icon: 'mdi-star', content: 'Content for card 1.' },
                { title: 'Card 2', icon: 'mdi-heart', content: 'Content for card 2.' },
                { title: 'Card 3', icon: 'mdi-check', content: 'Content for card 3.' },
                { title: 'Card 4', icon: 'mdi-alert', content: 'Content for card 4.' },
            ],
            projects: [
                {
                    id: 1,
                    title: 'Moderní kancelář',
                    description: 'Elegantní laminátové podlahy v korporátním prostředí s vysokou odolností proti opotřebení.',
                    image: '/fotecky/LP.png',
                    type: 'Laminát'
                },
                {
                    id: 2,
                    title: 'Rodinný dům',
                    description: 'Luxusní vinylové podlahy s dekorem dřeva pro celý rodinný dům včetně koupelen.',
                    image: '/fotecky/SP2.png',
                    type: 'Vinyl'
                },
                {
                    id: 3,
                    title: 'Obchodní prostor',
                    description: 'Odolné podlahové řešení pro obchod s vysokou frekvencí návštěvníků.',
                    image: '/fotecky/OSHP.png',
                    type: 'Epoxid'
                },
                {
                    id: 1,
                    title: 'Moderní kancelář',
                    description: 'Elegantní laminátové podlahy v korporátním prostředí s vysokou odolností proti opotřebení.',
                    image: '/fotecky/LP.png',
                    type: 'Laminát'
                },
                {
                    id: 2,
                    title: 'Rodinný dům',
                    description: 'Luxusní vinylové podlahy s dekorem dřeva pro celý rodinný dům včetně koupelen.',
                    image: '/fotecky/SP2.png',
                    type: 'Vinyl'
                },
                {
                    id: 3,
                    title: 'Obchodní prostor',
                    description: 'Odolné podlahové řešení pro obchod s vysokou frekvencí návštěvníků.',
                    image: '/fotecky/OSHP.png',
                    type: 'Epoxid'
                }
            ],
            additionalImages: [
                {
                    src: '/fotecky/SP2.png',
                    alt: 'Additional reference project 1'
                },
                {
                    src: '/fotecky/LP.png',
                    alt: 'Additional reference project 2'
                }
            ]
        };
    },
};
</script>
<style scoped>
.avatar-shadow {
    box-shadow: 10px 10px 0 rgb(var(--v-theme-primary));
}
</style>