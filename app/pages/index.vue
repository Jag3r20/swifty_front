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
    <v-container fluid class="py-16 px-16" id="proc-my">
        <v-row class="align-center">
            <v-col cols="12" md="6" class="d-flex flex-column justify-center">
                <h4 class="text-primary text-h3 mb-2">PROČ SWIFTY</h4>
                <h2 class="text-h2 font-weight-bold text-on-surface">CO Z NÁS DĚLÁ VAŠI PRVNÍ VOLBU</h2>
            </v-col>
            <v-col cols="12" md="6">
                <v-row>
                    <v-col cols="12" sm="6" v-for="(card, index) in infoCards" :key="card.title" :class="{'mt-16': index % 2 === 1}">
                        <v-card color="blue-grey-lighten-4" elevation="0" rounded="lg" class="info-card pa-4 position-relative">
                            <v-icon color="blue-grey-darken-2" size="large" :class="index === 3 ? 'card-icon-bottom-right' : 'card-icon-top-right'">{{ card.icon }}</v-icon>
                            <v-card-title class="pa-0 mb-3">    
                                <span class="text-blue-grey-darken-3">{{ card.title }}</span>
                            </v-card-title>
                            <v-card-text class="pa-0 text-blue-grey-darken-2 card-content">
                                {{ card.content }}
                            </v-card-text>
                        </v-card>
                    </v-col>
                </v-row>
            </v-col>
        </v-row>
    </v-container>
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
    <v-container fluid class="pa-0">
        <v-row class="mb-8">
            <v-col cols="12" class="text-center">
                <h2 class="text-h2 font-weight-bold text-on-surface">Co nabízíme</h2>
                <h4 class="text-primary text-h6 mb-2">Od oprav až po výstavbu nových podlah</h4>
            </v-col>
        </v-row>
        <v-row class="px-4">
            <v-col cols="12">
                <div class="d-flex overflow-x-auto pb-4 projects-scroll">
                    <div v-for="project in projects" :key="project.id" class="flex-shrink-0 project-item">
                        <v-card elevation="4" rounded="lg" class="project-card">
                            <v-img :src="project.image" :alt="project.title" height="300" cover class="project-image">
                                <template v-slot:placeholder>
                                    <div class="d-flex align-center justify-center fill-height">
                                        <v-progress-circular color="primary" indeterminate></v-progress-circular>
                                    </div>
                                </template>
                                <div class="project-overlay">
                                    <div class="project-overlay-content pa-6">
                                        <h3 class="text-h5 font-weight-bold text-white mb-3">
                                            {{ project.title }}
                                        </h3>
                                        <p class="text-white project-description">
                                            {{ project.description }}
                                        </p>
                                    </div>
                                </div>
                                <div class="position-absolute bottom-0 left-0 pa-4 project-title-default">
                                    <h3 class="text-h5 font-weight-bold text-white project-title">
                                        {{ project.title }}
                                    </h3>
                                </div>
                            </v-img>
                        </v-card>
                    </div>
                </div>
            </v-col>
        </v-row>
    </v-container>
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
                <h2 class="text-h1 font-weight-bold mb-6 text-on-surface">Tohle jsme my</h2>
                <p class="text-h6 mx-auto about-text text-on-surface">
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

</template>

<script>
export default {
    data() {
        return {
            infoCards: [
                { title: 'BEZ OMEZENÍ', icon: 'mdi-cancel', content: 'Pracujeme, zatímco vy fungujete dál.\nMontáž plánujeme tak, aby váš provoz nemusel stát.' },
                { title: 'RYCHLOST', icon: 'mdi-lightning-bolt', content: 'Dodržujeme termíny, ne výmluvy.\nPodlahy realizujeme efektivně a bez zbytečných průtahů.' },
                { title: 'KVALITA', icon: 'mdi-wall', content: 'Každý detail má své místo.\nPoužíváme prověřené materiály a dbáme na precizní zpracování.' },
                { title: 'SPOLUPRÁCE', icon: 'mdi-hand-heart', content: 'Záleží nám na tom, abyste byli spokojení.\nNasloucháme, radíme a hledáme nejlepší řešení společně s vámi.' },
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
.hero-avatar {
    position: absolute;
    bottom: -110px;
    right: -110px;
    z-index: 1;
}

.avatar-shadow {
    box-shadow: 10px 10px 0 rgb(var(--v-theme-primary));
}

.info-card {
    box-shadow: 10px 10px 0 rgb(var(--v-theme-primary)) !important;
    transition: transform 0.2s ease;
}

.info-card:hover {
    transform: translate(-2px, -2px);
    box-shadow: 12px 12px 0 rgb(var(--v-theme-primary)) !important;
}

.card-icon-top-right {
    position: absolute;
    top: 16px;
    right: 16px;
}

.card-icon-bottom-right {
    position: absolute;
    bottom: 16px;
    right: 16px;
}

.card-content {
    white-space: pre-line;
}

.projects-scroll {
    gap: 20px;
    scroll-behavior: smooth;
    scrollbar-width: thin;
    scrollbar-color: rgb(var(--v-theme-primary)) rgb(var(--v-theme-surface-variant));
    max-width: 1120px;
    margin: 0 auto;
}

.project-item {
    width: 360px;
    min-width: 350px;
}

.project-card {
    overflow: hidden;
}

.project-title-default {
    transition: opacity 0.3s ease;
}

.project-card:hover .project-title-default {
    opacity: 0;
}

.project-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.9) 0%, rgba(var(--v-theme-primary), 0.7) 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
}

.project-card:hover .project-overlay {
    opacity: 1;
}

.project-overlay-content {
    text-align: center;
}

.project-description {
    font-size: 0.95rem;
    line-height: 1.5;
}

.about-text {
    max-width: 800px;
    line-height: 1.6;
}
</style>