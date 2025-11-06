<template>
    <v-container fluid class="pa-0">

        <v-container fluid class="pa-0" style="background-image: url('/fotecky/PSO.png'); background-size: cover; background-position: center; width: 100vw; height: 70vh; margin: 0; margin-top: -48px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding-left: 10%; position: relative; z-index: 1;">
            <h1 style="text-align: left; padding-left: 40px; color: #FFFFFF; font-size: 4rem; font-weight: bold;">Podlahy <span style="color: #FF7E47;">Swifty</span></h1>
            <h2 style="text-align: left; padding-left: 40px; color: #FFFFFF; font-size: 2.5rem; font-weight: 600;">Podlaha, která <span style="color: #FF7E47;">vydrží</span>. realizace, která <br> <span style="color: #FF7E47;">nezastaví</span> váš provoz.</h2>

            <v-avatar size="700" style="position: absolute; bottom: -110px; right: -110px; z-index: 1;">
                <v-img src="/fotecky/SP.png" alt="Hero Circle"></v-img>
            </v-avatar>
        </v-container>


        <v-container class="pa-0" style="position: relative; max-width: 100%; width: 100vw; margin: 0; z-index: 10; background-color: #F5F5F5;">
            <v-container fluid class="pa-0 ma-0 pt-8">
                <v-row>
                    <v-col class="d-flex flex-row align-start justify-start">
                        <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-4 px-16" >
                            <v-card-title class="text-h5 font-weight-bold">
                                <span>Prúběh-spolupráce</span>
                            </v-card-title>
                        </v-card>
                    </v-col>
                </v-row>
            </v-container>
            <div style="padding: 120px 10% 100px 10%;">
                <v-row>
                    <v-col cols="12" md="4" class="text-center">
                        <v-avatar size="300" class="mb-4" style="box-shadow: 10px 10px 0 #FF7E47;">
                            <v-img src="/fotecky/LP.png" alt="Circle 1"></v-img>
                        </v-avatar>
                        <h3>Domluva</h3>
                        <p>Společně doladíme detaily a očekávání</p>
                    </v-col>
                    <v-col cols="12" md="4" class="text-center">
                        <v-avatar size="300" class="mb-4" style="box-shadow: 10px 10px 0 #FF7E47;">
                            <v-img src="/fotecky/SP2.png" alt="Circle 2"></v-img>
                        </v-avatar>
                        <h3>Provedení</h3>
                        <p>Postaráme se o kvalitní realizaci podle dohody</p>
                    </v-col>
                    <v-col cols="12" md="4" class="text-center">
                        <v-avatar size="300" class="mb-4" style="box-shadow: 10px 10px 0 #FF7E47;">
                            <v-img src="/fotecky/OSHP.png" alt="Circle 3"></v-img>
                        </v-avatar>
                        <h3>Předání</h3>
                        <p>Hotový výsledek odevzdáme včas a připravený k použití</p>
                    </v-col>
                </v-row>
                <v-row justify="center" class="mt-6">
                    <v-btn color="primary" rounded style="font-size: 1.5rem; padding: 25px 40px; line-height: 1.4; text-transform: uppercase; display: flex; align-items: center; justify-content: center; text-align: center; min-width: 350px; min-height: 80px; white-space: normal;">
                        Začít<br>Spolupráci
                    </v-btn>
                </v-row>
            </div>
        </v-container>

        <v-container class="pa-0" style="max-width: 100%; width: 100vw; margin: 0; position: relative;">

            <v-container fluid class="pa-0 ma-0 pt-16">
                <v-row>
                    <v-col class="d-flex flex-row align-start justify-start">
                        <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-4 px-16" >
                            <v-card-title class="text-h5 font-weight-bold">
                                <span>Proč-My</span>
                            </v-card-title>
                        </v-card>
                    </v-col>
                </v-row>
            </v-container>
            <div style="padding: 80px 10% 60px 10%;">
                <v-row>

                    <v-col cols="12" md="6">
                        <h4 style="color: #FF7E47;">Smaller Title</h4>
                        <h2 style="font-size: 2.5rem; font-weight: bold; color: #000000;">Larger Title</h2>
                    </v-col>

                    <v-col cols="12" md="6">
                        <v-row>
                            <v-col cols="12" md="6" v-for="card in infoCards" :key="card.title">
                                <v-card outlined style="box-shadow: 0px 4px 10px rgba(255, 126, 71, 0.8); border: 1px solid #FF7E47;">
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



        <v-container fluid class="pa-0 ma-0" >
            <v-container fluid class="pa-0 ma-0 pt-16">
                <v-row>
                    <v-col class="d-flex flex-row align-start justify-start">
                        <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-4 px-16" >
                            <v-card-title class="text-h5 font-weight-bold">
                                <span>Naše Práce</span>
                            </v-card-title>
                        </v-card>
                    </v-col>
                </v-row>
            </v-container>
                <v-row class="mb-8">
                    <v-col cols="12" class="text-center">
                        <h2 class="text-h2 font-weight-bold text-on-surface">Co nabízíme</h2> <h4 class="text-primary text-h6 mb-2">Od oprav až po výstavbu nových podlah</h4>
                    </v-col>
                </v-row>
                

                <div class="px-4">
                    <div 
                        class="d-flex overflow-x-auto pb-4" 
                        style="gap: 20px; scroll-behavior: smooth; scrollbar-width: thin; scrollbar-color: #FF7E47 #F5F5F5; max-width: 1120px; margin: 0 auto;"
                    >
                        <div 
                            v-for="project in projects" 
                            :key="project.id"
                            class="flex-shrink-0"
                            style="width: 360px; min-width: 350px;"
                        >
                            <v-card elevation="4" rounded="lg" class="project-card">
                                <v-img 
                                    :src="project.image" 
                                    :alt="project.title"
                                    height="300"
                                    cover
                                    class="project-image"
                                >
                                    <template v-slot:placeholder>
                                        <div class="d-flex align-center justify-center fill-height">
                                            <v-progress-circular
                                                color="primary"
                                                indeterminate
                                            ></v-progress-circular>
                                        </div>
                                    </template>
                                    
                                    <!-- Title overlay at bottom left -->
                                    <div class="position-absolute bottom-0 left-0 pa-4">
                                        <h3 class="text-h5 font-weight-bold" style="color: #FFFFFF; text-shadow: 2px 2px 4px rgba(0,0,0,0.7);">
                                            {{ project.title }}
                                        </h3>
                                    </div>
                                </v-img>
                            </v-card>
                        </div>
                    </div>
                </div>
        </v-container>
    </v-container>

    <!-- Fifth Section: Additional Gallery -->
    <v-container fluid class="pa-0 ma-0" >
        <v-container fluid class="pa-0 ma-0 pt-16">
            <v-row>
                <v-col class="d-flex flex-row align-start justify-start">
                    <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-4 px-16" >
                        <v-card-title class="text-h5 font-weight-bold">
                            <span>O-Nás</span>
                        </v-card-title>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
        <v-container class="py-16">
            <!-- Centered Title and Text -->
            <v-row class="mb-12">
                <v-col cols="12" class="text-center">
                    <h2 class="text-h1 font-weight-bold mb-6" style="color: #000000;">Tohle jsme my</h2>
                    <p class="text-h6 mx-auto" style="max-width: 800px; line-height: 1.6; color: #000000;">
                        Za každou podlahou, kterou děláme, stojí lidé, kteří svou práci berou vážně. máme rádi, když všechno běží hladce - bez zdržení, bez stresu, bez omezení. Věříme, žekvalitní výsledek vzniká tehdy, když si rozumíme s vámi i mezi sebou. Proto stavíme na otevřené komunikaci a poctivé práci od začátku až do předání.
                    </p>
                </v-col>
            </v-row>
            
            <!-- Two Image Cards -->
            <v-row class="justify-center">
                <v-col cols="12" md="5" v-for="(image, index) in additionalImages" :key="index" class="mb-6">
                    <v-card elevation="4" rounded="lg">
                        <v-img 
                            :src="image.src" 
                            :alt="image.alt"
                            height="300"
                            cover
                        >
                            <template v-slot:placeholder>
                                <div class="d-flex align-center justify-center fill-height">
                                    <v-progress-circular
                                        color="primary"
                                        indeterminate
                                    ></v-progress-circular>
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