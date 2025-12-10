<template>
    <section id="hero" class="hero-section position-relative overflow-hidden">
        <!-- Desktop Layout -->
        <v-container fluid class="hero-content-wrapper position-relative d-none d-md-block pa-0">
            <v-row class="fill-height align-center ma-0" style="min-height: 100vh;">
                <v-col cols="12" md="5" lg="5" class="py-12 py-md-16 px-6 px-md-12 hero-text-column">

                    <!-- Main Heading -->
                    <h1 class="hero-title text-h3 text-sm-h2 text-md-h1 font-weight-bold mb-4 mb-md-6 animate-slide-up">
                        Podlahy<br>
                        <span class="text-primary d-inline-block">
                            Swifty
                        </span>
                    </h1>

                    <!-- Subtitle -->
                    <p class="hero-subtitle text-h6 text-md-h5 mb-6 mb-md-8 font-weight-regular animate-slide-up-delayed">
                        Podlaha, která 
                        <span class="text-primary font-weight-bold">vydrží</span>.<br class="d-none d-sm-block">
                        Realizace, která 
                        <span class="text-primary font-weight-bold">nezastaví</span> váš provoz.
                    </p>

                    <!-- Key Features -->
                    <v-row dense class="mb-6 mb-md-10 animate-fade-in-delayed">
                        <v-col cols="12" sm="6" class="d-flex align-center mb-2">
                            <v-icon color="primary" size="small" class="mr-2">mdi-clock-fast</v-icon>
                            <span class="text-body-2 text-md-body-1">Realizace do 72h</span>
                        </v-col>
                        <v-col cols="12" sm="6" class="d-flex align-center mb-2">
                            <v-icon color="primary" size="small" class="mr-2">mdi-shield-check</v-icon>
                            <span class="text-body-2 text-md-body-1">5 let záruka</span>
                        </v-col>
                        <v-col cols="12" sm="6" class="d-flex align-center">
                            <v-icon color="primary" size="small" class="mr-2">mdi-factory</v-icon>
                            <span class="text-body-2 text-md-body-1">Za plného provozu</span>
                        </v-col>
                        <v-col cols="12" sm="6" class="d-flex align-center">
                            <v-icon color="primary" size="small" class="mr-2">mdi-account-check</v-icon>
                            <span class="text-body-2 text-md-body-1">Profesionální tým</span>
                        </v-col>
                    </v-row>

                    <!-- CTA Buttons -->
                    <div class="d-flex flex-column flex-sm-row ga-3 ga-sm-4 animate-scale-in">
                        <v-btn
                            color="primary"
                            size="x-large"
                            variant="flat"
                            href="#kontakt"
                            class="text-none font-weight-bold px-8 elevation-8 mb-2"
                            rounded="lg">
                            <v-icon start>mdi-phone</v-icon>
                            Začít Spolupráci
                        </v-btn>
                        <v-btn
                            color="secondary"
                            size="x-large"
                            variant="outlined"
                            href="#nase-prace"
                            class="text-none font-weight-bold px-8"
                            rounded="lg">
                            <v-icon start>mdi-briefcase</v-icon>
                            Naše Práce
                        </v-btn>
                    </div>

                    <!-- Stats -->
                    <v-row class="mt-8 mt-md-12 animate-fade-in-delayed">
                        <v-col cols="4" class="text-center">
                            <div class="text-h4 text-md-h3 font-weight-bold text-primary">72h</div>
                            <div class="text-caption text-md-body-2 text-grey">Maximální realizace</div>
                        </v-col>
                        <v-col cols="4" class="text-center">
                            <div class="text-h4 text-md-h3 font-weight-bold text-primary">0%</div>
                            <div class="text-caption text-md-body-2 text-grey">Prostoje</div>
                        </v-col>
                        <v-col cols="4" class="text-center">
                            <div class="text-h4 text-md-h3 font-weight-bold text-primary">5 let</div>
                            <div class="text-caption text-md-body-2 text-grey">Záruka</div>
                        </v-col>
                    </v-row>
                </v-col>
                
                <!-- Desktop Image Column with Skew Transform -->
                <v-col cols="12" md="7" lg="7" class="pa-0 hero-image-column position-relative">
                    <div class="hero-image-wrapper">
                        <div>
                            <v-img 
                                src="/fotecky/LP.png" 
                                alt="Hero Background" 
                                cover 
                                class="hero-image"
                                height="100vh">
                            </v-img>
                        </div>
                        <!-- Vertical accent bar -->
                        <div class="hero-accent-bar"></div>
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <!-- Mobile Layout -->
        <div class="d-md-none">
            <!-- Mobile Image -->
            <div class="hero-mobile-image-top position-relative">
                <v-img 
                    src="/fotecky/LP.png" 
                    alt="Hero Background" 
                    cover 
                    height="50vh"
                    class="hero-mobile-img">
                </v-img>
                <!-- Mobile Image Overlay -->
                <div class="hero-mobile-overlay position-absolute"></div>
            </div>

            <!-- Mobile Content -->
            <v-container fluid class="hero-mobile-content py-8 px-4">
                <h1 class="text-h4 font-weight-bold mb-3 animate-slide-up">
                    Podlahy<br>
                    <span class="text-primary">Swifty</span>
                </h1>

                <p class="text-body-1 mb-6 animate-slide-up-delayed">
                    Podlaha, která <span class="text-primary font-weight-bold">vydrží</span>.<br>
                    Realizace, která <span class="text-primary font-weight-bold">nezastaví</span> váš provoz.
                </p>

                <!-- Mobile Features Grid -->
                <v-row dense class="mb-6">
                    <v-col cols="6" class="mb-3">
                        <div class="d-flex align-center">
                            <v-icon color="primary" size="small" class="mr-2">mdi-clock-fast</v-icon>
                            <span class="text-caption">Realizace do 72h</span>
                        </div>
                    </v-col>
                    <v-col cols="6" class="mb-3">
                        <div class="d-flex align-center">
                            <v-icon color="primary" size="small" class="mr-2">mdi-shield-check</v-icon>
                            <span class="text-caption">5 let záruka</span>
                        </div>
                    </v-col>
                    <v-col cols="6">
                        <div class="d-flex align-center">
                            <v-icon color="primary" size="small" class="mr-2">mdi-factory</v-icon>
                            <span class="text-caption">Za plného provozu</span>
                        </div>
                    </v-col>
                    <v-col cols="6">
                        <div class="d-flex align-center">
                            <v-icon color="primary" size="small" class="mr-2">mdi-account-check</v-icon>
                            <span class="text-caption">Profesionální tým</span>
                        </div>
                    </v-col>
                </v-row>

                <!-- Mobile CTA Buttons -->
                <div class="d-flex flex-column ga-3 mb-6">
                    <v-btn
                        color="primary"
                        size="large"
                        variant="flat"
                        href="#kontakt"
                        block
                        class="text-none font-weight-bold">
                        <v-icon start size="small">mdi-phone</v-icon>
                        Začít Spolupráci
                    </v-btn>
                    <v-btn
                        color="secondary"
                        size="large"
                        variant="outlined"
                        href="#nase-prace"
                        block
                        class="text-none font-weight-bold">
                        <v-icon start size="small">mdi-briefcase</v-icon>
                        Naše Práce
                    </v-btn>
                </div>

                <!-- Mobile Stats -->
                <v-row dense>
                    <v-col cols="4" class="text-center">
                        <div class="text-h5 font-weight-bold text-primary">72h</div>
                        <div class="text-caption text-grey">Realizace</div>
                    </v-col>
                    <v-col cols="4" class="text-center">
                        <div class="text-h5 font-weight-bold text-primary">0%</div>
                        <div class="text-caption text-grey">Prostoje</div>
                    </v-col>
                    <v-col cols="4" class="text-center">
                        <div class="text-h5 font-weight-bold text-primary">5 let</div>
                        <div class="text-caption text-grey">Záruka</div>
                    </v-col>
                </v-row>
            </v-container>
        </div>

        <!-- Scroll Indicator (Desktop Only) -->
        <div class="position-absolute bottom-0 start-50 translate-middle-x mb-8 d-none d-md-block">
            <v-btn
                icon
                variant="text"
                size="small"
                class="animate-bounce"
                href="#prubeh-spoluprace">
                <v-icon color="primary">mdi-chevron-down</v-icon>
            </v-btn>
        </div>
    </section>
    <v-container fluid class="pa-0 ma-0 pt-8">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" class="py-2 px-16 title-card position-relative overflow-hidden">
                    <v-card-title class="text-h5 font-weight-bold">
                        Průběh spolupráce
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-container fluid class="pa-0 mb-8" id="prubeh-spoluprace">
        <v-row class="my-16 d-flex align-center justify-center" dense>
            <v-col cols="12" md="6" lg="4" @mouseenter="timelineItemHover" @mouseleave="timelineItemUnhover"
                class="text-center timeline-item">
                <v-avatar size="300" class="mb-4 avatar-shadow" color="primary">
                    <v-img src="/fotecky/LP.png" alt="Domluva"></v-img>
                </v-avatar>
                <div class="mt-4">
                    <v-icon size="36" color="primary">mdi-handshake</v-icon>
                    <h3>Domluva</h3>
                    <p>Společně doladíme detaily a očekávání</p>
                </div>
            </v-col>
            <v-col cols="12" md="6" lg="4" @mouseenter="timelineItemHover" @mouseleave="timelineItemUnhover"
                class="text-center timeline-item">
                <v-avatar size="300" class="mb-4 avatar-shadow" color="primary">
                    <v-img src="/fotecky/SP2.png" alt="Provádíme"></v-img>
                </v-avatar>
                <div class="mt-4">
                    <v-icon size="36" color="primary">mdi-hammer-wrench</v-icon>
                    <h3>Provedení</h3>
                    <p>Postaráme se o kvalitní realizaci podle dohody</p>
                </div>

            </v-col>
            <v-col cols="12" md="6" lg="4" @mouseenter="timelineItemHover" @mouseleave="timelineItemUnhover"
                class="text-center timeline-item mt-2">
                <v-avatar size="300" class="mb-4 avatar-shadow" color="primary">
                    <v-img src="/fotecky/OSHP.png" alt="Předání"></v-img>
                </v-avatar>
                <div class="mt-4">
                    <v-icon size="36" color="primary">mdi-gift-outline</v-icon>
                    <h3>Předání</h3>
                    <p>Hotový výsledek odevzdáme včas a připravený k použití</p>
                </div>
            </v-col>
        </v-row>
        <v-row justify="center" class="mt-6">
            <v-btn color="primary" size="x-large" class="text-center cta-btn-primary" href="#kontakt">
                Začít<br>Spolupráci
            </v-btn>
        </v-row>
    </v-container>
    <v-container fluid class="pa-0">
        <!-- Dynamic Showcase Banner -->
        <v-row class="align-center justify-space-between px-16 py-4 bg-black">
            <v-col cols="auto">
                <span class="text-white text-h4 font-weight-bold text-uppercase">{{ currentServiceShowcase.title }}</span>
            </v-col>
            <v-col cols="auto">
                <v-card color="black" variant="outlined" class="px-4 py-2 realizace-card">
                    <div class="d-flex align-center">
                        <v-icon color="primary" size="large" class="mr-3">mdi-clock-outline</v-icon>
                        <div>
                            <div class="text-primary font-weight-bold">realizace: {{ currentServiceShowcase.duration }}</div>
                            <div class="text-primary">{{ currentServiceShowcase.mode }}</div>
                        </div>
                    </div>
                </v-card>
            </v-col>
        </v-row>
        
        <!-- Services Tabs Section -->
        <v-row class="px-16 pt-4">
            <v-col cols="12" md="4">
                <v-tabs v-model="selectedServiceTab" direction="vertical" color="primary" class="service-tabs">
                    <v-tab v-for="service in services" :key="service.id" :value="service.id" 
                        class="service-tab text-left"
                        :class="{ 'service-tab-inactive': selectedServiceTab !== service.id }">
                        <div class="d-flex flex-column justify-start align-start">
                            <span class="text-primary text-caption font-weight-medium mb-1">{{ service.category }}</span>
                            <span class="text-h6 font-weight-bold">{{ service.title }}</span>
                        </div>
                    </v-tab>
                </v-tabs>
            </v-col>
            <v-col cols="12" md="8">
                <v-tabs-window v-model="selectedServiceTab">
                    <v-tabs-window-item v-for="service in services" :key="service.id" :value="service.id">
                        <div class="service-content">
                            <v-row no-gutters>
                                <v-col cols="12" md="7" class="pa-6">
                                    <div v-for="feature in service.features" :key="feature.title" class="mb-4">
                                        <div class="d-flex align-center mb-2">
                                            <v-icon color="primary" class="mr-2">{{ feature.icon }}</v-icon>
                                            <div class="text-subtitle-1 font-weight-bold text-on-surface">
                                                {{ feature.title }}
                                            </div>
                                        </div>
                                        <div class="text-body-1 text-on-surface">
                                            {{ feature.description }}
                                        </div>
                                    </div>
                                </v-col>
                                <v-col cols="12" md="5">
                                    <v-img :src="service.image" :alt="service.title" cover height="100%"
                                        min-height="300" class="rounded"></v-img>
                                </v-col>
                            </v-row>
                            <div class="service-footer pa-4 mt-4 rounded d-flex justify-space-between align-end">
                                <div>
                                    <div v-for="(item, index) in service.footer" :key="item.title" 
                                        :class="{ 'mb-3': index < service.footer.length - 1 }">
                                        <div class="font-weight-bold text-grey-darken-2">{{ item.title }}</div>
                                        <div class="text-body-2 text-grey-darken-1 mt-1">
                                            {{ item.description }}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </v-tabs-window-item>
                </v-tabs-window>
            </v-col>
        </v-row>
    </v-container>

    <v-container fluid class="pa-0 ma-0 pt-16">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" class="py-2 px-16 title-card position-relative overflow-hidden">
                    <v-card-title class="text-h5 font-weight-bold">
                        Proč My
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-container fluid class="px-16 pb-16" id="proc-my">
        <v-row class="align-center">
            <v-col cols="12" md="6" class="d-flex flex-column justify-center">
                <h4 class="text-primary text-h3 mb-2">PROČ SWIFTY</h4>
                <h2 class="text-h2 font-weight-bold text-on-surface">CO Z NÁS DĚLÁ VAŠI PRVNÍ VOLBU</h2>
            </v-col>
            <v-col cols="12" md="6">
                <v-row>
                    <v-col cols="12" sm="6" v-for="(card, index) in infoCards" :key="card.title"
                        :class="index % 2 === 1 ? 'py-3 mt-sm-8' : 'py-3'">
                        <v-card color="secondary" flat @mouseenter="infoCardHover"
                            @mouseleave="infoCardUnhover" class="info-card pa-4 position-relative overflow-hidden">
                            <v-icon color="background" size="large" class="card-icon-top-right">{{ card.icon
                            }}</v-icon>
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
    </v-container>

    <!-- Dark Footer Stripe -->
    <v-container fluid class="pa-0">
        <v-sheet color="surface" class="py-8 py-md-12 px-4">
            <v-row class="align-center mx-0 mx-md-8">
                <v-col cols="12" md="8" class="text-center text-md-left">
                    <h3 class="text-h5 text-md-h4 font-weight-bold text-on-surface mb-3 mb-md-2 text-uppercase">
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
                    <v-btn color="white"
                        class="font-weight-bold text-uppercase cta-sample-btn"
                        size="x-large"
                        block
                        :class="{ 'text-h6': $vuetify.display.mdAndUp, 'text-body-1': $vuetify.display.smAndDown }">
                        Chci vzorek zdarma
                    </v-btn>
                </v-col>
            </v-row>
        </v-sheet>
    </v-container>

    <v-container fluid class="pa-0 ma-0 pt-16">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" class="py-2 px-16 title-card position-relative overflow-hidden">
                    <v-card-title class="text-h5 font-weight-bold">
                        Naše Práce
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-container fluid class="px-4" id="nase-prace">
        <v-row class="mb-8">
            <v-col cols="12" class="text-center">
                <h2 class="text-h2 font-weight-bold text-on-surface">Co nabízíme</h2>
                <h4 class="text-primary text-h6 mb-2">Od oprav až po výstavbu nových podlah</h4>
            </v-col>
        </v-row>

        <div class="custom-carousel-wrapper">
            <v-btn icon color="primary" size="large" class="carousel-nav-btn carousel-nav-prev" elevation="2"
                @click="slideCarousel('prev')">
                <v-icon>mdi-chevron-left</v-icon>
            </v-btn>

            <div class="custom-carousel-container" ref="carouselContainer">
                <div class="custom-carousel-track h-100" ref="carouselTrack">
                    <div v-for="project in displayedProjects" :key="project.uniqueId" class="custom-carousel-item h-100"
                        :style="{ width: `${100 / carouselConfig.cardsToShow}%` }">
                        <v-card class="mx-2 project-card d-flex flex-column" elevation="2">
                            <v-img :src="project.image" :alt="project.title" cover height="200"></v-img>
                            <v-card-title class="text-h6 font-weight-bold text-on-surface">
                                {{ project.title }}
                            </v-card-title>
                            <v-card-text class="text-body-2 text-on-surface flex-grow-1">
                                {{ project.description }}
                            </v-card-text>
                        </v-card>
                    </div>
                </div>
            </div>

            <v-btn icon color="primary" size="large" class="carousel-nav-btn carousel-nav-next" elevation="2"
                @click="slideCarousel('next')">
                <v-icon>mdi-chevron-right</v-icon>
            </v-btn>
        </div>
    </v-container>

    <v-container fluid class="pa-0 ma-0 pt-16">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" class="py-2 px-16 title-card position-relative overflow-hidden">
                    <v-card-title class="text-h5 font-weight-bold">
                        O-Nás
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>

    <v-container fluid id="o-nas" class="px-4 px-md-16">
        <!-- First Part: Large image with overlapping smaller image and text -->
        <v-row class="mt-6 mb-8 mb-md-16 align-center justify-center flex-column-reverse flex-md-row">
            <v-col cols="12" md="5" class="position-relative mt-6 mt-md-0">
                <div class="position-relative">
                    <v-img src="/fotecky/LP.png" alt="Main about image" cover height="400" class="d-md-none"></v-img>
                    <v-img src="/fotecky/LP.png" alt="Main about image" cover height="600" class="d-none d-md-block"></v-img>
                    <div class="small-image-overlay d-none d-md-block">
                        <v-img src="/fotecky/SP2.png" alt="Overlay image" cover height="300"
                            class="white-outline"></v-img>
                    </div>
                </div>
            </v-col>
            <v-spacer class="d-none d-md-block"></v-spacer>
            <v-col cols="12" md="6">
                <h3 class="text-h4 text-md-h2 font-weight-bold text-on-surface mb-4 mb-md-6 about-us-title-1">TOHLE JSME MY</h3>
                <p class="text-body-1 text-md-h6 text-on-surface mb-6 mb-md-8 about-us-text-1">
                    Za každou podlahou, kterou děláme, stojí lidé, kteří svou práci berou vážně. Máme rádi, když všechno
                    běží hladce — <span class="text-primary">bez zdržení, bez stresu, bez omezení</span>. Věříme, že
                    kvalitní výsledek vzniká tehdy, když si rozumíme s vámi i mezi sebou. Proto stavíme na otevřené
                    komunikaci a poctivé práci od začátku až do předání.
                </p>
                <v-list class="bg-transparent pa-0">
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1 text-on-surface">Individuální přístup ke každému
                            projektu</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1 text-on-surface">Důraz na kvalitu materiálů i
                            zpracování</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1 text-on-surface">Realizace bez zbytečných
                            prostojů</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1 text-on-surface">Férová komunikace a dodržení domluvených
                            termínů</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1 text-on-surface">Spokojenost zákazníka na prvním
                            místě</v-list-item-title>
                    </v-list-item>
                </v-list>
            </v-col>
        </v-row>
        <v-row class="mt-6 mb-8 mb-md-16 align-center justify-center">
            <v-col cols="12" md="6">
                <h3 class="text-h4 text-md-h2 font-weight-bold text-on-surface mb-4 mb-md-6 about-us-title-2">PROČ SI VYBRAT NÁS</h3>
                <p class="text-body-1 text-md-h6 text-on-surface mb-6 mb-md-8 about-us-text-2">
                    Věříme, že dobrá práce začíná poctivým přístupem. Nejde jen o samotnou podlahu, ale o celý proces –
                    od
                    prvního kontaktu až po poslední detail. Každý projekt bereme osobně, protože víme, že i malá zakázka
                    může mít velký dopad. S námi získáte jistotu, že všechno proběhne <span class="text-primary">včas,
                        čistě
                        a bez zbytečných starostí</span>.
                </p>
                <v-list class="bg-transparent pa-0">
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1 text-on-surface">Individuální přístup ke každému
                            projektu</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1 text-on-surface">Důraz na kvalitu materiálů i
                            zpracování</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1 text-on-surface">Realizace bez zbytečných
                            prostojů</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1 text-on-surface">Férová komunikace a dodržení domluvených
                            termínů</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1 text-on-surface">Spokojenost zákazníka na prvním
                            místě</v-list-item-title>
                    </v-list-item>
                </v-list>
            </v-col>
            <v-spacer class="d-none d-md-block"></v-spacer>
            <v-col cols="12" md="5" class="position-relative mt-6 mt-md-0">
                <div class="position-relative">
                    <v-img src="/fotecky/SP2.png" alt="Main about image" cover height="400" class="d-md-none"></v-img>
                    <v-img src="/fotecky/SP2.png" alt="Main about image" cover height="600" class="d-none d-md-block"></v-img>
                    <div class="small-image-overlay-left d-none d-md-block">
                        <v-img src="/fotecky/LP.png" alt="Overlay image" cover height="300"
                            class="white-outline"></v-img>
                    </div>
                </div>
            </v-col>
        </v-row>
    </v-container>

    <!-- CTA Section -->
    <v-container fluid class="pa-0 ma-0 pt-16">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" class="py-2 px-16 title-card position-relative overflow-hidden">
                    <v-card-title class="text-h5 font-weight-bold">
                        Kontakt
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-container fluid class="px-16 pb-16" id="kontakt">
        <v-row class="align-stretch">
            <!-- Left Side: Title, Text, and Info Boxes -->
            <v-col cols="12" md="5">
                <h2 class="text-h2 font-weight-bold text-on-surface mb-4">Kontaktujte Nás</h2>
                <p class="text-body-1 text-on-surface mb-8">
                    Jsme připraveni odpovědět na všechny vaše dotazy, vysvětlit postup a navrhnout nejlepší řešení
                    přesně
                    pro váš provoz. Stačí nás kontaktovat — ozveme se vám co nejdříve a domluvíme si další kroky. Rychlá
                    domluva, férový přístup, jasná nabídka.
                </p>
                <!-- Orange Info Box -->
                <v-card color="primary" flat class="pa-4 mb-4">
                    <h3 class="text-body-1 font-weight-bold text-on-primary mb-3 text-uppercase">Co se stane po
                        odeslání?
                    </h3>
                    <div class="d-flex align-start mb-2">
                        <span class="text-body-2 font-weight-bold text-black mr-2">1.</span>
                        <span class="text-body-2 text-on-primary">Technik posoudí vaši poptávku a dostupnost
                            termínů.</span>
                    </div>
                    <div class="d-flex align-start mb-2">
                        <span class="text-body-2 font-weight-bold text-black mr-2">2.</span>
                        <span class="text-body-2 text-on-primary">Pokud je potřeba, zavoláme vám pro upřesnění
                            detailů.</span>
                    </div>
                    <div class="d-flex align-start">
                        <span class="text-body-2 font-weight-bold text-black mr-2">3.</span>
                        <span class="text-body-2 text-on-primary">Zašleme vám nezávaznou kalkulaci na email.</span>
                    </div>
                </v-card>
                <!-- Standard Swifty Info Box -->
                <v-card color="surface" flat class="pa-4">
                    <v-row no-gutters class="align-stretch">
                        <v-col cols="6">
                            <h3 class="text-body-1 font-weight-bold text-on-surface mb-3 text-uppercase">STANDARD SWIFTY
                            </h3>
                            <div class="d-flex align-start mb-2">
                                <v-icon color="primary" size="small" class="mr-2 mt-1">mdi-check-circle</v-icon>
                                <div>
                                    <div class="text-body-2 font-weight-bold text-on-surface">Rychlá realizace</div>
                                    <div class="text-caption text-grey">Do 72 hodin od schválení</div>
                                </div>
                            </div>
                            <div class="d-flex align-start mb-2">
                                <v-icon color="primary" size="small" class="mr-2 mt-1">mdi-check-circle</v-icon>
                                <div>
                                    <div class="text-body-2 font-weight-bold text-on-surface">Záruka kvality</div>
                                    <div class="text-caption text-grey">5 let záruka na práci</div>
                                </div>
                            </div>
                            <div class="d-flex align-start">
                                <v-icon color="primary" size="small" class="mr-2 mt-1">mdi-check-circle</v-icon>
                                <div>
                                    <div class="text-body-2 font-weight-bold text-on-surface">Férová cena</div>
                                    <div class="text-caption text-grey">Bez skrytých poplatků</div>
                                </div>
                            </div>
                        </v-col>
                        <v-col cols="6" class="d-flex align-center justify-end">
                            <v-img src="/fotecky/LP.png" alt="Standard Swifty" height="200" cover></v-img>
                        </v-col>
                    </v-row>
                </v-card>
            </v-col>
            <v-spacer></v-spacer>
            <!-- Contact Form -->
            <v-col cols="12" md="5" class="d-flex">
                <v-card color="surface" flat class="pa-8 flex-grow-1 d-flex flex-column">
                    <v-form ref="contactForm" class="d-flex flex-column flex-grow-1">
                        <v-row>
                            <v-col cols="6" class="py-1">
                                <span class="text-primary text-body-2 font-weight-medium">Jméno a příjmení</span>
                                <v-text-field v-model="contactFormData.name" placeholder="Jan Novák"
                                    variant="solo-filled" density="compact" bg-color="grey-darken-3" hide-details flat
                                 class="mt-1">
                                    <template v-slot:prepend-inner>
                                        <v-icon size="small" color="grey">mdi-account</v-icon>
                                    </template>
                                </v-text-field>
                            </v-col>
                            <v-col cols="6" class="py-1">
                                <span class="text-primary text-body-2 font-weight-medium">Název firmy</span>
                                <v-text-field v-model="contactFormData.company" placeholder="Firma s.r.o."
                                    variant="solo-filled" density="compact" bg-color="grey-darken-3" hide-details flat
                                 class="mt-1">
                                    <template v-slot:prepend-inner>
                                        <v-icon size="small" color="grey">mdi-domain</v-icon>
                                    </template>
                                </v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col cols="6" class="py-1">
                                <span class="text-primary text-body-2 font-weight-medium">Telefon</span>
                                <v-text-field v-model="contactFormData.phone" placeholder="+420 123 456 789"
                                    variant="solo-filled" density="compact" bg-color="grey-darken-3" hide-details flat
                                 class="mt-1">
                                    <template v-slot:prepend-inner>
                                        <v-icon size="small" color="grey">mdi-phone</v-icon>
                                    </template>
                                </v-text-field>
                            </v-col>
                            <v-col cols="6" class="py-1">
                                <span class="text-primary text-body-2 font-weight-medium">Email</span>
                                <v-text-field v-model="contactFormData.email" placeholder="jan@firma.cz"
                                    variant="solo-filled" density="compact" bg-color="grey-darken-3" hide-details flat
                                 class="mt-1">
                                    <template v-slot:prepend-inner>
                                        <v-icon size="small" color="grey">mdi-email</v-icon>
                                    </template>
                                </v-text-field>
                            </v-col>
                        </v-row>
                        <v-row class="flex-grow-1">
                            <v-col cols="12" class="py-1 d-flex flex-column">
                                <span class="text-primary text-body-2 font-weight-medium">Poznámka</span>
                                <v-textarea v-model="contactFormData.message"
                                    placeholder="Popište váš projekt nebo dotaz..." variant="solo-filled"
                                    density="compact" bg-color="grey-darken-3" hide-details flat
                                    class="mt-1 flex-grow-1" auto-grow></v-textarea>
                            </v-col>
                        </v-row>
                        <v-row class="mt-auto">
                            <v-col cols="12" class="pt-4 d-flex justify-end">
                                <v-btn color="primary" size="default"
                                    class="font-weight-bold text-uppercase px-6">
                                    Odeslat
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-form>
                </v-card>
            </v-col>
        </v-row>
    </v-container>


</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue';

const { $gsap } = useNuxtApp();

const selectedServiceTab = ref('epoxidove');

// Current service showcase (dynamically updated)
const currentServiceShowcase = ref({
    title: 'REKONSTRUKCE MONTÁŽNÍ LINKY ZA PROVOZU',
    duration: '72h',
    mode: 'nonstop'
});

// Services data structure
const services = ref([
    {
        id: 'epoxidove',
        category: 'PRŮMYSLOVÉ ŘEŠENÍ',
        title: 'Epoxidové podlahy',
        image: '/fotecky/LP.png',
        showcase: {
            title: 'REKONSTRUKCE MONTÁŽNÍ LINKY ZA PROVOZU',
            duration: '72h',
            mode: 'nonstop'
        },
        features: [
            {
                icon: 'mdi-shield-check',
                title: 'Vysoká odolnost',
                description: 'Epoxidové podlahy jsou ideální volbou pro průmyslové prostory, garáže a sklady. Nabízejí výjimečnou odolnost proti chemikáliím, oděru a mechanickému poškození.'
            },
            {
                icon: 'mdi-broom',
                title: 'Snadná údržba',
                description: 'Díky hladkému povrchu jsou snadno udržovatelné a hygienické. Jsou vhodné pro potravinářský průmysl, laboratoře i výrobní haly s vysokými nároky na čistotu.'
            },
            {
                icon: 'mdi-palette',
                title: 'Různé varianty',
                description: 'Aplikujeme různé typy epoxidových systémů - od samonivelačních stěrek po vícevrstvé nátěry s protiskluzovou úpravou. Každé řešení přizpůsobujeme vašim potřebám.'
            }
        ],
        footer: [
            {
                title: 'Životnost',
                description: 'Epoxidové podlahy při správné údržbě vydrží až 20 let bez nutnosti výměny.'
            },
            {
                title: 'Barevné varianty',
                description: 'Nabízíme širokou škálu barev a povrchových úprav včetně protiskluzových variant.'
            }
        ]
    },
    {
        id: 'polyuretanove',
        category: 'FLEXIBILNÍ ŘEŠENÍ',
        title: 'Polyuretanové podlahy',
        image: '/fotecky/SP2.png',
        showcase: {
            title: 'FLEXIBILNÍ PODLAHA PRO KAŽDÝ PROVOZ',
            duration: '48h',
            mode: 'za provozu'
        },
        features: [
            {
                icon: 'mdi-weather-sunny',
                title: 'UV odolnost',
                description: 'Polyuretanové podlahy jsou flexibilní a odolné vůči UV záření. Jsou vhodné pro venkovní použití i prostory s vysokým provozem.'
            },
            {
                icon: 'mdi-human-handsup',
                title: 'Komfort při práci',
                description: 'Vynikají pružností, která tlumí nárazy a snižuje únavu při dlouhém stání. Ideální pro sportovní haly, parkoviště a terasy.'
            },
            {
                icon: 'mdi-flask',
                title: 'Chemická odolnost',
                description: 'Polyuretanové podlahy jsou odolné vůči abrazi a chemikáliím. Nabízíme různé barevné varianty a povrchové úpravy pro estetický vzhled.'
            }
        ],
        footer: [
            {
                title: 'Teplotní odolnost',
                description: 'Polyuretanové podlahy odolávají teplotním výkyvům od -40°C do +80°C.'
            },
            {
                title: 'Ekologie',
                description: 'Jsou ekologické a neobsahují škodlivé látky pro zdraví ani životní prostředí.'
            }
        ]
    },
    {
        id: 'opravy',
        category: 'RYCHLÁ POMOC',
        title: 'Opravy a sanace',
        image: '/fotecky/OSHP.png',
        showcase: {
            title: 'EXPRESNÍ OPRAVY BEZ PROSTOJŮ',
            duration: '24h',
            mode: 'expresně'
        },
        features: [
            {
                icon: 'mdi-wrench',
                title: 'Kompletní opravy',
                description: 'Provádíme kompletní opravy a sanace poškozených podlah. Rychle a efektivně obnovíme funkčnost vašich podlah.'
            },
            {
                icon: 'mdi-magnify',
                title: 'Diagnostika',
                description: 'Nejprve provedeme diagnostiku stavu podlahy a navrhneme optimální řešení. Opravy realizujeme s minimálním narušením vašeho provozu.'
            },
            {
                icon: 'mdi-hammer',
                title: 'Moderní technologie',
                description: 'Specializujeme se na opravu trhlin, výtluků a delaminace. Používáme moderní technologie pro rychlé a trvalé opravy bez nutnosti výměny celé podlahy.'
            }
        ],
        footer: [
            {
                title: 'Expresní opravy',
                description: 'Nabízíme expresní opravy do 24 hodin pro urgentní případy a havárie.'
            },
            {
                title: 'Záruka',
                description: 'Poskytujeme záruku na všechny provedené práce pro vaši jistotu.'
            }
        ]
    }
]);

// Contact form data
const contactFormData = ref({
    name: '',
    company: '',
    phone: '',
    email: '',
    message: ''
});

const projects = ref([
    {
        id: 1,
        title: 'Epoxidová Podlaha v Továrně',
        description: 'Realizace odolné epoxidové podlahy v průmyslové továrně pro zvýšení trvanlivosti a snadné údržby.',
        image: '/fotecky/LP.png',
        showcase: {
            title: 'REKONSTRUKCE MONTÁŽNÍ LINKY ZA PROVOZU',
            duration: '72h',
            mode: 'nonstop'
        }
    },
    {
        id: 2,
        title: 'Polyuretanová Podlaha v Skladě',
        description: 'Instalace hladké polyuretanové podlahy ve skladu pro zlepšení bezpečnosti a efektivity práce.',
        image: '/fotecky/PSO.png',
        showcase: {
            title: 'NOVÁ PODLAHA VE SKLADU',
            duration: '48h',
            mode: 'za provozu'
        }
    },
    {
        id: 3,
        title: 'Oprava Podlahy v Obchodním Centru',
        description: 'Rychlá a efektivní oprava poškozené podlahe v rušném obchodním centru s minimálním narušením provozu.',
        image: '/fotecky/SP.png',
        showcase: {
            title: 'EXPRESNÍ OPRAVA V OBCHODNÍM CENTRU',
            duration: '24h',
            mode: 'víkend'
        }
    },
    {
        id: 4,
        title: 'Nová Podlaha v Výrobní Hali',
        description: 'Kompletní pokládka nové podlahy v moderní výrobní hale s důrazem na kvalitu a trvanlivost.',
        image: '/fotecky/SP2.png',
        showcase: {
            title: 'KOMPLETNÍ POKLÁDKA VÝROBNÍ HALY',
            duration: '96h',
            mode: 'víkendový provoz'
        }
    },
]);

// Currently displayed project showcase
const currentProjectShowcase = ref(projects.value[0].showcase);

// Screen width for other responsive features
const screenWidth = ref(0);

const infoCards = ref([
    { title: 'BEZ OMEZENÍ', icon: 'mdi-cancel', content: 'Pracujeme, zatímco vy fungujete dál.\nMontáž plánujeme tak, aby váš provoz nemusel stát.' },
    { title: 'RYCHLOST', icon: 'mdi-lightning-bolt', content: 'Dodržujeme termíny, ne výmluvy.\nPodlahy realizujeme efektivně a bez zbytečných průtahů.' },
    { title: 'KVALITA', icon: 'mdi-wall', content: 'Každý detail má své místo.\nPoužíváme prověřené materiály a dbáme na precizní zpracování.' },
    { title: 'SPOLUPRÁCE', icon: 'mdi-hand-heart', content: 'Záleží nám na tom, abyste byli spokojení.\nNasloucháme, radíme a hledáme nejlepší řešení společně s vámi.' },
]);

const timelineItemHover = (event) => {
    const item = event.currentTarget;
    $gsap.to(item.children, {
        '--shadow-x': '35px',
        scale: 1.1,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
    });
};

const timelineItemUnhover = (event) => {
    const item = event.currentTarget;
    $gsap.to(item.children, {
        '--shadow-x': '10px',
        scale: 1,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
    });
};

const infoCardHover = (event) => {
    const card = event.currentTarget;
    $gsap.to(card, {
        scale: 1.02,
        rotateZ: 1,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto',
    });
};

const infoCardUnhover = (event) => {
    const card = event.currentTarget;
    $gsap.to(card, {
        scale: 1,
        rotateZ: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto',
    });
};

// Use carousel composable
const {
    carouselTrack,
    carouselContainer,
    displayedProjects,
    responsiveConfig: carouselConfig,
    slideCarousel
} = useCarousel(projects);

// Watch for service tab changes and update showcase
watch(selectedServiceTab, (newServiceId) => {
    const selectedService = services.value.find(s => s.id === newServiceId);
    if (selectedService && selectedService.showcase) {
        currentServiceShowcase.value = selectedService.showcase;
    }
});

// Use scroll animations composable
useScrollAnimations();

// Initialize GSAP animations only on client side
onMounted(() => {
    // Initialize screen width and update on resize
    const updateScreenSize = () => {
        screenWidth.value = window.innerWidth;
    };

    updateScreenSize();
    window.addEventListener('resize', updateScreenSize);

    // Hero animations (optional enhancement on top of CSS animations)
    $gsap.from('.hero-title', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2
    });
    
    $gsap.from('.hero-subtitle', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.4
    });

    // Scroll-triggered animations
    $gsap.from('.about-us-title-1', {
        scrollTrigger: {
            trigger: '.about-us-title-1',
            start: 'top 80%',
            once: true,
        },
        x: 1000,
        opacity: 0,
        duration: 1.2,
        ease: 'back.out(1.2)',
    });
    $gsap.from('.about-us-title-2', {
        scrollTrigger: {
            trigger: '.about-us-title-2',
            start: 'top 80%',
            once: true,
        },
        x: -1000,
        opacity: 0,
        duration: 1.2,
        ease: 'back.out(1.2)',
    });
    $gsap.from('.about-us-text-1', {
        scrollTrigger: {
            trigger: '.about-us-title-1',
            start: 'top 80%',
            once: true,
        },
        x: 1000,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: 'back.out(1.2)',
    });
    $gsap.from('.about-us-text-2', {
        scrollTrigger: {
            trigger: '.about-us-title-2',
            start: 'top 80%',
            once: true,
        },
        x: -1000,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: 'back.out(1.2)',
    });
    $gsap.utils.toArray('.title-card').forEach((card) => {
        $gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                once: true,
            },
            x: -500,
            duration: 0.5,
            ease: 'power4.out',
        });
    });

    $gsap.utils.toArray('.info-card').forEach((card) => {
        $gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                once: true,
            },
            y: 50,
            opacity: 0,
            duration: 1.5,
            ease: 'elastic.out',
        });
    });

    $gsap.utils.toArray('.timeline-item').forEach((item, index) => {
        $gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 75%',
                once: true,
            },
            y: 100,
            opacity: 0,
            duration: 0.9 + index * 0.25,
            ease: 'back.out(1.2)',
        });
    });
});

</script>

<style scoped>
/* Hero Section - Minimal Custom CSS */
.hero-section {
    min-height: 100vh;
    background: rgb(var(--v-theme-background));
}

.hero-content-wrapper {
    z-index: 2;
    min-height: 100vh;
    display: flex;
    align-items: center;
}

.hero-text-column {
    background: rgb(var(--v-theme-background));
    z-index: 3;
}

.hero-image-column {
    position: relative;
    z-index: 1;
    overflow: hidden;
}

.hero-image-wrapper {
    position: relative;
    width: 100%;
    height: 100vh;
    overflow: hidden;
}

.hero-image-skew {
    position: absolute;
    top: -5%;
    left: -10%;
    width: 120%;
    height: 110%;
    transform: skewX(-8deg);
    transform-origin: top left;
    overflow: hidden;
}

.hero-image {
    width: 100%;
    height: 100%;
    transform: skewX(8deg) scale(1.2);
    transform-origin: center;
    filter: brightness(0.92);
}

.hero-accent-bar {
    position: absolute;
    left: 0;
    top: 10%;
    bottom: 10%;
    width: 6px;
    background: linear-gradient(
        to bottom,
        transparent 0%,
        rgb(var(--v-theme-primary)) 15%,
        rgb(var(--v-theme-primary)) 85%,
        transparent 100%
    );
    z-index: 2;
    box-shadow: 0 0 20px rgba(var(--v-theme-primary-rgb), 0.5);
}

/* Mobile Hero Styles */
.hero-mobile-image-top {
    width: 100%;
    overflow: hidden;
}

.hero-mobile-img {
    width: 100%;
}

.hero-mobile-overlay {
    inset: 0;
    background: linear-gradient(
        to bottom,
        transparent 0%,
        rgba(var(--v-theme-background-rgb), 0.3) 50%,
        rgb(var(--v-theme-background)) 100%
    );
}

.hero-mobile-content {
    background: rgb(var(--v-theme-background));
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes scaleIn {
    from {
        opacity: 0;
        transform: scale(0.95);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes bounce {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-10px);
    }
}

.animate-fade-in {
    animation: fadeIn 0.8s ease-out;
}

.animate-slide-up {
    animation: slideUp 0.8s ease-out 0.2s both;
}

.animate-slide-up-delayed {
    animation: slideUp 0.8s ease-out 0.4s both;
}

.animate-fade-in-delayed {
    animation: fadeIn 0.8s ease-out 0.6s both;
}

.animate-scale-in {
    animation: scaleIn 0.8s ease-out 0.8s both;
}

.animate-bounce {
    animation: bounce 2s ease-in-out infinite;
}

/* Mobile Optimizations */
@media (max-width: 960px) {
    .hero-section {
        min-height: auto;
    }
}

/* Responsive text sizing handled by Vuetify classes */

/* Timeline Avatar Shadow */
.avatar-shadow {
    --shadow-x: 10px;
    --shadow-blur: 0px;
    box-shadow: var(--shadow-x) 10px var(--shadow-blur) rgb(var(--v-theme-primary));
    will-change: transform, box-shadow;
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Services Section */
.realizace-card {
    border-color: rgb(var(--v-theme-primary)) !important;
    border-width: 2px !important;
    background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.05) 0%, rgba(var(--v-theme-primary), 0.02) 100%);
}

.service-tabs :deep(.v-tab--selected) {
    border-left: 4px solid rgb(var(--v-theme-primary)) !important;
    background-color: rgba(var(--v-theme-primary), 0.08);
}

.service-tab {
    justify-content: flex-start !important;
    text-transform: none !important;
    margin-bottom: 8px;
    min-height: 80px !important;
}

.service-tab-inactive {
    opacity: 0.5;
}

.service-tab-inactive:hover {
    opacity: 0.8;
    background-color: rgba(var(--v-theme-primary), 0.04);
}

.service-footer {
    background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
    border-left: 4px solid #616161;
}

/* Info Cards */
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

/* Project Cards */
.project-card {
    height: 380px;
    transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.project-card:hover {
    transform: scale(1.05);
}

/* About Section Image Overlays */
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

/* Title Cards */
.title-card::after {
    content: '';
    position: absolute;
    inset: auto 0 0 0;
    height: 3px;
    background: linear-gradient(90deg, rgb(var(--v-theme-primary)) 0%, transparent 100%);
    opacity: 0;
    transition: opacity 0.3s;
}

.title-card:hover::after {
    opacity: 1;
}

/* Custom Carousel */
.custom-carousel-wrapper {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 32px 0;
    height: 100%;
}

.custom-carousel-container {
    flex: 1;
    height: 100%;
}

.custom-carousel-track {
    display: flex;
    will-change: transform;
}

.custom-carousel-item {
    flex-shrink: 0;
    height: 100%;
    padding: 0 8px;
}

.carousel-nav-btn {
    transition: transform 0.3s;
}

.carousel-nav-btn:hover {
    transform: scale(1.1);
}

.carousel-nav-btn:active {
    transform: scale(0.95);
}

@media (max-width: 959px) {
    .carousel-nav-btn {
        display: none;
    }
    
    .custom-carousel-container {
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
    }
    
    .custom-carousel-container::-webkit-scrollbar {
        display: none;
    }
    
    .custom-carousel-item {
        scroll-snap-align: start;
    }
}

/* Responsive Buttons */
@media (min-width: 960px) {
    .cta-sample-btn {
        min-width: 280px;
        height: 70px;
    }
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