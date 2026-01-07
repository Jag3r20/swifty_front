<template>
    <section id="hero" class="hero-section position-relative overflow-hidden">
        <!-- Desktop Layout -->
        <v-container fluid class="hero-content-wrapper position-relative d-none d-md-flex pa-0" style="min-height: 100vh;">
            <v-row class="fill-height align-center ma-0 w-100">
                <!-- Text Column -->
                <v-col cols="12" md="5" class="py-16 px-8 px-lg-12 hero-text-column d-flex flex-column justify-center">
                    <!-- Badge -->
                    <div class="mb-6 animate-slide-up">
                        <v-chip 
                            size="small"
                            color="primary" 
                            variant="tonal"
                            prepend-icon="mdi-lightning-bolt"
                            label>
                            Rychlé řešení pro váš provoz
                        </v-chip>
                    </div>

                    <!-- Main Heading -->
                    <h1 class="hero-title text-h2 font-weight-bold mb-6 line-height-tight animate-slide-up">
                        Podlahy, které <span class="text-primary">fungují</span>
                    </h1>

                    <!-- Subtitle -->
                    <p class="hero-subtitle text-h6 mb-8 text-medium-emphasis font-weight-regular animate-slide-up-delayed" style="max-width: 90%;">
                        Podlaha, která <span class="text-primary font-weight-bold">vydrží</span> přetížení.
                        Realizace, která <span class="text-primary font-weight-bold">nezastaví</span> váš provoz.
                    </p>

                    <!-- Key Features with Icons -->
                    <div class="mb-10 animate-fade-in-delayed">
                        <div class="d-flex align-center mb-4">
                            <v-icon color="primary" size="20" class="mr-3">mdi-clock-fast</v-icon>
                            <span class="text-body-1">Realizace do 72 hodin</span>
                        </div>
                        <div class="d-flex align-center mb-4">
                            <v-icon color="primary" size="20" class="mr-3">mdi-shield-check</v-icon>
                            <span class="text-body-1">5 let záruka na práci</span>
                        </div>
                        <div class="d-flex align-center mb-4">
                            <v-icon color="primary" size="20" class="mr-3">mdi-factory</v-icon>
                            <span class="text-body-1">Montáž za plného provozu</span>
                        </div>
                        <div class="d-flex align-center">
                            <v-icon color="primary" size="20" class="mr-3">mdi-account-check</v-icon>
                            <span class="text-body-1">Profesionální a zkušený tým</span>
                        </div>
                    </div>

                    <!-- CTA Buttons -->
                    <div class="d-flex ga-4 animate-scale-in mb-10">
                        <v-btn 
                            color="primary" 
                            size="large" 
                            variant="flat" 
                            href="#kontakt"
                            class="font-weight-bold px-8 elevation-4"
                            rounded="lg">
                            <v-icon start>mdi-phone</v-icon>
                            Kontaktovat
                        </v-btn>
                        <v-btn 
                            color="primary"
                            size="large" 
                            variant="outlined" 
                            href="#nase-prace"
                            class="font-weight-bold px-8"
                            rounded="lg">
                            <v-icon start>mdi-briefcase</v-icon>
                            Naše práce
                        </v-btn>
                    </div>

                    <!-- Stats Row -->
                    <div class="hero-stats animate-fade-in-delayed">
                        <div class="stat-item">
                            <div class="stat-value text-h5 font-weight-bold text-primary">72h</div>
                            <div class="stat-label text-body-2 text-medium-emphasis">Max. realizace</div>
                        </div>
                        <div class="stat-divider"></div>
                        <div class="stat-item">
                            <div class="stat-value text-h5 font-weight-bold text-primary">0%</div>
                            <div class="stat-label text-body-2 text-medium-emphasis">Prostoje</div>
                        </div>
                        <div class="stat-divider"></div>
                        <div class="stat-item">
                            <div class="stat-value text-h5 font-weight-bold text-primary">5 let</div>
                            <div class="stat-label text-body-2 text-medium-emphasis">Záruka</div>
                        </div>
                    </div>
                </v-col>

                <!-- Image Column -->
                <v-col cols="12" md="7" class="pa-0 hero-image-column position-relative">
                    <div class="hero-image-wrapper">
                        <v-img 
                            src="/bratislava/img4.webp" 
                            alt="Profesionální pokládka podlah" 
                            cover 
                            height="100vh"
                            class="hero-image">
                        </v-img>
                        <!-- Overlay gradient -->
                        <div class="hero-image-overlay"></div>
                    </div>
                </v-col>
            </v-row>
        </v-container>

        <!-- Mobile Layout -->
        <div class="d-md-none hero-mobile">
            <!-- Mobile Image -->
            <div class="hero-mobile-image position-relative overflow-hidden" style="height: 45vh;">
                <v-img 
                    src="/bratislava/img4.webp" 
                    alt="Hero Background" 
                    cover
                    class="hero-mobile-img">
                </v-img>
                <div class="hero-mobile-image-overlay"></div>
            </div>

            <!-- Mobile Content -->
            <v-container class="hero-mobile-content py-8 px-4">
                <!-- Badge -->
                <div class="mb-4 animate-slide-up">
                    <v-chip 
                        size="small"
                        color="primary" 
                        variant="tonal"
                        prepend-icon="mdi-lightning-bolt"
                        label>
                        Rychlé řešení
                    </v-chip>
                </div>

                <h1 class="text-h4 font-weight-bold mb-4 line-height-tight animate-slide-up">
                    Podlahy, které <span class="text-primary">fungují</span>
                </h1>

                <p class="text-body-1 mb-8 text-medium-emphasis animate-slide-up-delayed">
                    Podlaha, která <span class="text-primary font-weight-bold">vydrží</span>.
                    Realizace, která <span class="text-primary font-weight-bold">nezastaví</span> provoz.
                </p>

                <!-- Features -->
                <div class="mb-8">
                    <div class="d-flex align-center mb-3">
                        <v-icon color="primary" size="18" class="mr-2">mdi-clock-fast</v-icon>
                        <span class="text-body-2">Do 72 hodin</span>
                    </div>
                    <div class="d-flex align-center mb-3">
                        <v-icon color="primary" size="18" class="mr-2">mdi-shield-check</v-icon>
                        <span class="text-body-2">5 let záruka</span>
                    </div>
                    <div class="d-flex align-center mb-3">
                        <v-icon color="primary" size="18" class="mr-2">mdi-factory</v-icon>
                        <span class="text-body-2">Za provozu</span>
                    </div>
                    <div class="d-flex align-center">
                        <v-icon color="primary" size="18" class="mr-2">mdi-account-check</v-icon>
                        <span class="text-body-2">Profesionální tým</span>
                    </div>
                </div>

                <!-- CTA Buttons -->
                <div class="d-flex flex-column ga-3 mb-8">
                    <v-btn 
                        color="primary" 
                        size="large" 
                        variant="flat" 
                        href="#kontakt" 
                        block
                        class="font-weight-bold">
                        <v-icon start size="small">mdi-phone</v-icon>
                        Kontaktovat
                    </v-btn>
                    <v-btn 
                        color="primary"
                        size="large" 
                        variant="outlined" 
                        href="#nase-prace" 
                        block
                        class="font-weight-bold">
                        <v-icon start size="small">mdi-briefcase</v-icon>
                        Naše práce
                    </v-btn>
                </div>

                <!-- Mobile Stats -->
                <div class="hero-mobile-stats">
                    <div class="stat-item-mobile text-center">
                        <div class="stat-value text-h5 font-weight-bold text-primary">72h</div>
                        <div class="stat-label text-caption text-medium-emphasis">Realizace</div>
                    </div>
                    <div class="stat-item-mobile text-center">
                        <div class="stat-value text-h5 font-weight-bold text-primary">0%</div>
                        <div class="stat-label text-caption text-medium-emphasis">Prostoje</div>
                    </div>
                    <div class="stat-item-mobile text-center">
                        <div class="stat-value text-h5 font-weight-bold text-primary">5 let</div>
                        <div class="stat-label text-caption text-medium-emphasis">Záruka</div>
                    </div>
                </div>
            </v-container>
        </div>

        <!-- Scroll Indicator (Visible on all devices) -->
        <div class="scroll-indicator d-flex position-absolute bottom-0 start-50 translate-middle-x mb-6">
            <v-btn 
                icon 
                variant="text" 
                size="small" 
                href="#prubeh-spoluprace"
                class="animate-bounce">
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
    <v-container fluid class="pa-0 py-10" id="prubeh-spoluprace">
        <v-row class="my-16 d-flex align-center justify-center" dense>
            <v-col cols="12" md="6" lg="4" @mouseenter="timelineItemHover" @mouseleave="timelineItemUnhover"
                class="text-center timeline-item">
                <v-avatar size="300" class="mb-4 avatar-shadow" color="surface">
                    <v-img src="/handshake.webp" alt="Domluva"></v-img>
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
                    <v-img src="/bratislava/img5.webp" alt="Provádíme"></v-img>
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
    <v-container fluid class="px-0 py-10 services-section">
        <!-- Enhanced Dynamic Showcase Banner -->
        <div class="showcase-banner-wrapper position-relative overflow-hidden animate-fade-in-scroll">
            <div class="showcase-banner-bg"></div>
            <div class="showcase-banner-grid"></div>

            <v-row class="align-center justify-space-between px-4 px-md-8 py-6 py-md-8 position-relative">
                <v-col cols="12" md="7" class="mb-4 mb-md-0 animate-slide-up-scroll">
                    <div class="showcase-title-wrapper">
                        <h3 class="text-white text-h5 text-md-h4 font-weight-bold text-uppercase mb-0 showcase-title">
                            {{ currentServiceShowcase.title }}
                        </h3>
                    </div>
                </v-col>
                <v-col cols="12" md="auto" class="animate-scale-in-scroll">
                    <v-card class="bg-background pa-4" elevation="8">
                        <div class="d-flex align-center">
                            <div class="realizace-icon-wrapper d-flex flex-column justify-center align-center mr-4">
                                <v-avatar size="48" color="primary" class="realizace-icon-avatar mb-2">
                                    <v-icon color="white" size="24">mdi-clock-fast</v-icon>
                                </v-avatar>
                                <div class="realizace-icon-pulse"></div>
                            </div>
                            <div>
                                <div class="text-caption text-grey-darken-1">Doba realizace</div>
                                <div class="d-flex align-center ga-3">
                                    <div class="text-h6 font-weight-bold mb-1">
                                        {{ currentServiceShowcase.duration }}
                                    </div>
                                    <v-chip size="x-small" color="primary" variant="flat" class="font-weight-bold">
                                        {{ currentServiceShowcase.mode }}
                                    </v-chip>
                                </div>
                            </div>
                        </div>
                    </v-card>
                </v-col>
            </v-row>
        </div>

        <!-- Enhanced Services Tabs Section -->
        <v-row class="px-4 px-md-8 pt-8 services-tabs-row">
            <v-col cols="12" md="4" class="pr-md-6 service-tabs-col animate-slide-in-left-scroll">
                <div class="mb-4">
                    <h4 class="text-h5 font-weight-bold mb-2">Naše služby</h4>
                    <p class="text-body-2 text-grey-darken-1">Vyberte si z našeho portfolia řešení</p>
                </div>

                <v-tabs v-model="selectedServiceTab" direction="vertical" color="primary" class="service-tabs-enhanced">
                    <v-tab v-for="(service, index) in services" :key="service.id" :value="service.id"
                        class="service-tab-enhanced text-left mb-3 animate-slide-in-left-scroll"
                        :style="{ 'animation-delay': `${index * 0.15}s` }"
                        :class="{ 'service-tab-active': selectedServiceTab === service.id }">
                        <div class="service-tab-content">
                            <div class="service-tab-number">{{ index + 1 }}</div>
                            <div class="flex-grow-1">
                                <div class="text-caption text-primary font-weight-bold text-uppercase mb-1">
                                    {{ service.category }}
                                </div>
                                <div class="text-h6 font-weight-bold">
                                    {{ service.title }}
                                </div>
                            </div>
                            <v-icon
                                :class="selectedServiceTab === service.id ? 'service-tab-icon-active' : 'service-tab-icon'"
                                size="small">
                                mdi-chevron-right
                            </v-icon>
                        </div>
                        <div class="service-tab-indicator"></div>
                    </v-tab>
                </v-tabs>
            </v-col>
            <v-col cols="12" md="8" class="animate-slide-in-right-scroll">
                <v-tabs-window v-model="selectedServiceTab">
                    <v-tabs-window-item v-for="service in services" :key="service.id" :value="service.id">
                        <div class="service-content-enhanced">
                            <!-- Main Content Card -->
                            <v-card class="service-main-card bg-background pa-6 pa-md-8" elevation="0">
                                <v-row no-gutters class="align-stretch">
                                    <!-- Features Column -->
                                    <v-col cols="12" md="7" class="pr-6 pr-md-8">
                                        <div class="d-flex flex-column ga-4">
                                            <v-card v-for="(feature, idx) in service.features" :key="feature.title"
                                                class="feature-card mb-4 bg-surface animate-fade-in-up-scroll" elevation="0"
                                                :style="{ 'animation-delay': `${idx * 0.15}s` }">
                                                <div class="feature-card-inner pa-4">
                                                    <!-- Icon Circle -->
                                                    <div
                                                        class="feature-icon-wrapper d-flex justify-center align-center ga-4 mb-3">
                                                        <v-avatar size="46" color="primary" class="feature-icon-avatar">
                                                            <v-icon color="white" size="28">{{ feature.icon }}</v-icon>
                                                        </v-avatar>
                                                        <!-- Title -->
                                                        <h4 class="text-h5 font-weight-bold text-on-surface mb-2">
                                                            {{ feature.title }}
                                                        </h4>
                                                        <div class="feature-icon-glow"></div>

                                                    </div>
                                                    <!-- Description -->
                                                    <p class="text-body-2 text-grey-darken-1 mb-0">
                                                        {{ feature.description }}
                                                    </p>
                                                </div>

                                                <!-- Decorative accent -->
                                                <div class="feature-accent"></div>
                                            </v-card>
                                        </div>
                                    </v-col>

                                    <!-- Image Column with Enhanced Styling -->
                                    <v-col cols="12" md="5" class="pa-0 service-image-col animate-scale-in-scroll">
                                        <v-row>
                                            <v-col>
                                                <div class="service-image-wrapper">
                                                    <v-img :src="service.image" :alt="service.title" cover height="100%"
                                                        min-height="300" class="service-image">
                                                    </v-img>
                                                    <!-- Gradient Overlay -->
                                                    <div class="service-image-overlay"></div>
                                                    <!-- Decorative Corner -->
                                                    <div class="service-image-corner"></div>
                                                </div>
                                            </v-col>
                                        </v-row>
                                        <v-row class="mt-6" no-gutters>
                                            <v-col v-for="(item, index) in service.footer" :key="item.title" cols="12"
                                                :md="12 / service.footer.length" class="px-2">
                                                <v-card class="service-footer-card animate-fade-in-up-scroll" elevation="0"
                                                    :style="{ 'animation-delay': `${(service.features.length + index) * 0.15}s` }">
                                                    <v-card-text class="pa-5">
                                                        <div class="d-flex flex-column align-start">
                                                            <!-- Decorative number badge -->
                                                            <div class="d-flex align-center mb-2">
                                                                <div class="footer-number-badge mr-3">
                                                                    <span class="text-primary font-weight-bold">{{ index
                                                                        + 1
                                                                        }}</span>
                                                                </div>
                                                                <div
                                                                    class="text-subtitle-1 font-weight-bold text-on-surface mb-1">
                                                                    {{ item.title }}
                                                                </div>
                                                            </div>
                                                            <div class="flex-grow-1">
                                                                <div class="text-body-2 text-grey-darken-1">
                                                                    {{ item.description }}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </v-card-text>
                                                    <!-- Bottom accent line -->
                                                    <div class="footer-card-accent"></div>
                                                </v-card>
                                            </v-col>
                                        </v-row>
                                    </v-col>
                                </v-row>
                            </v-card>

                            <!-- Enhanced Footer Section -->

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
                <h2 class="text-h2 font-weight-bold">CO Z NÁS DĚLÁ VAŠI PRVNÍ VOLBU</h2>
            </v-col>
            <v-col cols="12" md="6">
                <v-row>
                    <v-col cols="12" sm="6" v-for="(card, index) in infoCards" :key="card.title"
                        :class="index % 2 === 1 ? 'py-3 mt-sm-8' : 'py-3'">
                        <v-card color="secondary" flat @mouseenter="infoCardHover" @mouseleave="infoCardUnhover"
                            class="info-card pa-4 position-relative overflow-hidden">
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
        <!-- Mobile scroll cue -->
        <v-row justify="center" class="d-md-none mt-8">
            <v-col cols="auto" class="text-center">
                <div class="scroll-cue-mobile">
                    <v-icon color="primary" size="20">mdi-chevron-down</v-icon>
                </div>
            </v-col>
        </v-row>
    </v-container>

    <!-- Dark Footer Stripe -->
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
    <v-container fluid class="px-4 px-md-10 py-8 py-md-12" id="nase-prace">
        <v-row class="mb-6 mb-md-10">
            <v-col cols="12" class="text-center">
                <h2 class="text-h3 text-md-h2 font-weight-bold mb-3">Co nabízíme</h2>
                <h4 class="text-primary text-body-1 text-md-h6 mb-4">Od oprav až po výstavbu nových podlah</h4>
                <!-- Mobile touch indicator - Enhanced -->
                <div class="d-md-none mt-4 mb-2">
                    <v-card color="primary" variant="flat" class="pa-3 swipe-hint-card d-flex align-center justify-center">
                        <v-icon size="20" color="white" class="mr-2 swipe-hint-icon">mdi-gesture-swipe-horizontal</v-icon>
                        <span class="text-white text-caption font-weight-medium">Potáhněte pro více projektů</span>
                    </v-card>
                </div>
            </v-col>
        </v-row>

        <div class="custom-carousel-wrapper flex d-flex align-center justify-center">
            <v-btn icon color="primary" size="x-large" class="carousel-nav-btn carousel-nav-prev overflow-hidden"
                elevation="4" @click="handleCarouselSlide('prev')">
                <v-icon size="large">mdi-chevron-left</v-icon>
            </v-btn>

            <div class="custom-carousel-container" :class="!isTransitioning ? `overflow-visible` : ``"
                ref="carouselContainer">
                <div class="custom-carousel-track" :class="!isTransitioning ? `overflow-visible` : ``"
                    ref="carouselTrack">
                    <div v-for="service in displayedProjects" :key="service.id" class="custom-carousel-item "
                        :style="{ width: `${100 / carouselConfig.cardsToShow}%` }">
                        <v-card class="project-card" elevation="0" @click="openProjectDetails(service)" style="cursor: pointer;">
                            <div class="project-image-wrapper position-relative">
                                <v-img :src="service.image" :alt="service.title" cover height="240"
                                    class="project-image">
                                </v-img>
                                <div class="project-image-overlay"></div>
                                <div class="project-badge position-absolute">
                                    <v-icon size="small" color="white">mdi-check-circle</v-icon>
                                </div>
                            </div>
                            <div class="project-card-content">
                                <v-card-title
                                    class="text-h6 font-weight-bold text-wrap px-4 pt-4 pb-2 project-title">
                                    {{ service.title }}
                                </v-card-title>
                                <v-card-text class="text-body-2 text-grey-darken-1 px-4 pb-6 project-description">
                                    {{ service.category }}
                                </v-card-text>
                            </div>
                            <div class="project-card-footer mt-auto">
                                <v-divider></v-divider>
                                <v-card-actions class="px-4 py-3">
                                    <v-chip size="small" color="primary" variant="flat" class="font-weight-medium">
                                        <v-icon start size="x-small">mdi-clock-fast</v-icon>
                                        {{ service.showcase.duration }}
                                    </v-chip>
                                    <v-spacer></v-spacer>
                                    <v-btn size="small" variant="text" color="primary" class="text-none" @click.stop="openProjectDetails(service)">
                                        Více info
                                        <v-icon end size="small">mdi-arrow-right</v-icon>
                                    </v-btn>
                                </v-card-actions>
                            </div>
                        </v-card>
                    </div>
                </div>
            </div>

            <v-btn icon color="primary" size="x-large" class="carousel-nav-btn carousel-nav-next" elevation="4"
                @click="handleCarouselSlide('next')">
                <v-icon size="large">mdi-chevron-right</v-icon>
            </v-btn>
        </div>

        <!-- Carousel indicators for mobile -->
        <v-row class="mt-6 d-md-none" justify="center">
            <v-col cols="auto">
                <div class="d-flex gap-2 justify-center">
                    <div v-for="n in projects.length" :key="n" class="carousel-indicator"
                        :class="{ 'carousel-indicator-active': n === currentCarouselPosition }">
                    </div>
                </div>
            </v-col>
        </v-row>
    </v-container>

    <!-- Project Detail Modal - Enhanced -->
    <v-dialog v-model="showProjectModal" max-width="1000" class="project-detail-modal ma-4" transition="dialog-transition" :fullscreen="$vuetify.display.smAndDown">
        <v-card v-if="getSelectedService" class="project-detail-card" elevation="0">
            <!-- Mobile Toolbar - Always visible on mobile -->
            <v-toolbar color="primary" class="d-md-none mobile-modal-toolbar" density="compact">
                <v-btn icon="mdi-chevron-left" variant="text" @click="navigateService('prev')"></v-btn>
                <v-toolbar-title class="text-center text-body-1 font-weight-bold">
                    {{ getSelectedService.title }}
                </v-toolbar-title>
                <v-btn icon="mdi-chevron-right" variant="text" @click="navigateService('next')"></v-btn>
                <v-btn icon="mdi-close" variant="text" @click="closeProjectModal"></v-btn>
            </v-toolbar>

            <!-- Desktop Header with Close and Navigation -->
            <div class="project-modal-header position-relative d-none d-sm-none d-md-flex align-center justify-space-between px-6">
                <div class="project-header-gradient"></div>
                
                <!-- Left Section: Service Counter -->
                <div class="header-left d-flex align-center ga-4 position-relative z-10">
                    <div class="project-counter">
                        <span class="counter-label text-caption text-uppercase font-weight-bold">Služba</span>
                        <div class="counter-value">{{ services.findIndex(s => s.id === selectedServiceTab) + 1 }} / {{ services.length }}</div>
                    </div>
                </div>
                
                <!-- Right Section: Navigation and Close -->
                <div class="header-right d-flex align-center gap-2 position-relative z-10">
                    <!-- Navigation Arrows -->
                    <v-btn icon="mdi-chevron-left" variant="text" size="large" class="nav-btn" @click="navigateService('prev')" title="Předchozí služba"></v-btn>
                    <v-divider vertical class="mx-2" style="height: 20px; opacity: 0.3;"></v-divider>
                    <v-btn icon="mdi-chevron-right" variant="text" size="large" class="nav-btn" @click="navigateService('next')" title="Další služba"></v-btn>
                    <v-divider vertical class="mx-2" style="height: 20px; opacity: 0.3;"></v-divider>
                    <v-btn icon="mdi-close" variant="text" size="large" class="close-btn" @click="closeProjectModal" title="Zavřít"></v-btn>
                </div>
            </div>

            <v-row no-gutters class="align-start modal-content-row">
                <!-- Image Column with Enhanced Effects -->
                <v-col cols="12" md="6" class="pa-0 position-relative project-image-section">
                    <div class="project-image-container position-relative overflow-hidden">
                        <v-img 
                            :src="getSelectedService.image" 
                            :alt="getSelectedService.title" 
                            cover 
                            height="500" 
                            class="project-detail-image project-image-hover"
                        ></v-img>
                        
                        <!-- Image Overlay with Status -->
                        <div class="project-image-overlay-enhanced"></div>
                        
                        <!-- Service Badges -->
                        <div class="position-absolute bottom-4 left-4 d-flex flex-wrap gap-2">
                            <v-chip size="small" color="primary" variant="flat" class="font-weight-bold badge-animate">
                                <v-icon start size="small">mdi-check-circle</v-icon>
                                Ověřeno
                            </v-chip>
                            <v-chip size="small" color="success" variant="flat" class="font-weight-bold badge-animate">
                                <v-icon start size="small">mdi-star</v-icon>
                                Doporučeno
                            </v-chip>
                        </div>
                    </div>
                </v-col>

                <!-- Content Column with Enhanced Design -->
                <v-col cols="12" md="6" class="project-content-section">
                    <div class="project-detail-content pa-8">
                        <!-- Breadcrumb / Category -->
                        <div class="mb-4">
                            <span class="text-caption text-primary font-weight-bold text-uppercase tracking-wider">{{ getSelectedService.category }}</span>
                        </div>

                        <!-- Title with Enhanced Typography -->
                        <h2 class="text-h3 font-weight-bold mb-2 title-gradient">{{ getSelectedService.title }}</h2>

                        <!-- Duration Badge -->
                        <div class="mb-6 d-flex ga-2">
                            <v-chip size="small" color="primary" variant="tonal" class="duration-chip">
                                <v-icon start size="small">mdi-clock-fast</v-icon>
                                <span>{{ getSelectedService.showcase.duration }} realizace</span>
                            </v-chip>
                            <v-chip size="small" color="info" variant="tonal">
                                {{ getSelectedService.showcase.mode }}
                            </v-chip>
                        </div>

                        <!-- Description with Better Spacing -->
                        <p class="text-body-1 mb-8 text-grey-darken-1 line-height-relaxed">
                            Naši specialisté poskytují kompletní řešení pro {{ getSelectedService.title }}. Kombinujeme nejnovější technologie s tradiční zručností, abychom vám zajistili nejlepší výsledky.
                        </p>

                        <!-- Service Features -->
                        <div class="project-metrics d-flex flex-column align-start mb-8">
                            <div v-for="(feature, idx) in getSelectedService.features.slice(0, 3)" :key="idx" class="metric-item d-flex flex-row">
                                <div class="metric-icon">
                                    <v-icon color="primary" size="24">{{ feature.icon }}</v-icon>
                                </div>
                                <div>
                                    <div class="text-primary font-weight-bold text-uppercase">{{ feature.title }}</div>
                                </div>
                            </div>
                        </div>

                        <!-- Divider -->
                        <v-divider class="my-4"></v-divider>

                        <!-- Service Highlights -->
                        <div class="mb-8">
                            <h4 class="text-h6 font-weight-bold mb-4 text-surface">Výhody naší služby</h4>
                            <div class="highlights-list">
                                <div class="highlight-item">
                                    <v-icon color="primary" size="small" class="highlight-icon">mdi-check</v-icon>
                                    <span class="text-body-2 text-surface">Profesionální a certifikovaný tým</span>
                                </div>
                                <div class="highlight-item">
                                    <v-icon color="primary" size="small" class="highlight-icon">mdi-check</v-icon>
                                    <span class="text-body-2 text-surface">Nejnovější technologie a postupy</span>
                                </div>
                                <div class="highlight-item">
                                    <v-icon color="primary" size="small" class="highlight-icon">mdi-check</v-icon>
                                    <span class="text-body-2 text-surface">Konkurenční ceny a flexibilní podmínky</span>
                                </div>
                                <div class="highlight-item">
                                    <v-icon color="primary" size="small" class="highlight-icon">mdi-check</v-icon>
                                    <span class="text-body-2 text-surface">Dlouhodobá záruka na provedení</span>
                                </div>
                            </div>
                        </div>

                        <!-- Action Buttons with Enhanced Design -->
                        <div class="d-flex ga-3 flex-wrap">
                            <v-btn 
                                color="primary" 
                                size="large" 
                                variant="flat" 
                                href="#kontakt" 
                                class="font-weight-bold flex-grow-1 cta-btn-primary"
                                @click="closeProjectModal"
                            >
                                <v-icon start>mdi-phone</v-icon>
                                Objednat službu
                            </v-btn>
                            <v-btn 
                                color="primary" 
                                size="large" 
                                variant="outlined" 
                                @click="closeProjectModal" 
                                class="font-weight-bold flex-grow-1"
                            >
                                <v-icon start>mdi-arrow-left</v-icon>
                                Zpět na služby
                            </v-btn>
                        </div>
                    </div>
                </v-col>
            </v-row>
        </v-card>
    </v-dialog>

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
                    <v-img src="/bratislava/img3.webp" alt="Main about image" cover height="400" class="d-md-none"></v-img>
                    <v-img src="/bratislava/img3.webp" alt="Main about image" cover height="600"
                        class="d-none d-md-block"></v-img>
                    <div class="small-image-overlay d-none d-md-block">
                        <v-img src="/bratislava/img4.webp" alt="Overlay image" cover height="300"
                            class="white-outline"></v-img>
                    </div>
                </div>
            </v-col>
            <v-spacer class="d-none d-md-block"></v-spacer>
            <v-col cols="12" md="6">
                <h3 class="text-h4 text-md-h2 font-weight-bold mb-4 mb-md-6 about-us-title-1">TOHLE JSME
                    MY</h3>
                <p class="text-body-1 text-md-h6 mb-6 mb-md-8 about-us-text-1">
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
                        <v-list-item-title class="text-body-1">Individuální přístup ke každému
                            projektu</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1">Důraz na kvalitu materiálů i
                            zpracování</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1">Realizace bez zbytečných
                            prostojů</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1">Férová komunikace a dodržení domluvených
                            termínů</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1">Spokojenost zákazníka na prvním
                            místě</v-list-item-title>
                    </v-list-item>
                </v-list>
            </v-col>
        </v-row>
        <v-row class="mt-6 mb-8 mb-md-16 align-center justify-center">
            <v-col cols="12" md="6">
                <h3 class="text-h4 text-md-h2 font-weight-bold mb-4 mb-md-6 about-us-title-2">PROČ SI
                    VYBRAT NÁS
                </h3>
                <p class="text-body-1 text-md-h6 mb-6 mb-md-8 about-us-text-2">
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
                        <v-list-item-title class="text-body-1">Individuální přístup ke každému
                            projektu</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1">Důraz na kvalitu materiálů i
                            zpracování</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1">Realizace bez zbytečných
                            prostojů</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0 mb-2">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1">Férová komunikace a dodržení domluvených
                            termínů</v-list-item-title>
                    </v-list-item>
                    <v-list-item class="pa-0">
                        <template v-slot:prepend>
                            <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                        </template>
                        <v-list-item-title class="text-body-1">Spokojenost zákazníka na prvním
                            místě</v-list-item-title>
                    </v-list-item>
                </v-list>
            </v-col>
            <v-spacer class="d-none d-md-block"></v-spacer>
            <v-col cols="12" md="5" class="position-relative mt-6 mt-md-0">
                <div class="position-relative">
                    <v-img src="/bratislava/img2.webp" alt="Main about image" cover height="400" class="d-md-none"></v-img>
                    <v-img src="/bratislava/img2.webp" alt="Main about image" cover height="600"
                        class="d-none d-md-block"></v-img>
                    <div class="small-image-overlay-left d-none d-md-block">
                        <v-img src="/bratislava/img1.webp" alt="Overlay image" cover height="300"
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
    <v-container fluid class="pb-16 px-8" id="kontakt">
        <v-row class="align-stretch">
            <!-- Left Side: Title, Text, and Info Boxes -->
            <v-col cols="12" lg="7">
                <h2 class="text-h2 font-weight-bold mb-4">Kontaktujte Nás</h2>
                <p class="text-body-1 mb-8 text-grey-darken-1">
                    Jsme připraveni odpovědět na všechny vaše dotazy, vysvětlit postup a navrhnout nejlepší řešení
                    přesně
                    pro váš provoz. Stačí nás kontaktovat — ozveme se vám co nejdříve a domluvíme si další kroky. Rychlá
                    domluva, férový přístup, jasná nabídka.
                </p>
                <!-- Orange Info Box with Enhanced Design -->
                <v-card color="primary" flat
                    class="pa-5 mb-4 contact-info-card position-relative overflow-hidden elevation-4">
                    <div class="contact-card-decoration"></div>
                    <div class="d-flex align-center mb-4">
                        <h3 class="text-h4 font-weight-bold text-on-primary text-uppercase mb-0">Co se stane po
                            odeslání?
                        </h3>
                    </div>
                    <div class="d-flex align-start mb-3 contact-step">
                        <v-avatar size="32" color="black" class="mr-3 flex-shrink-0">
                            <v-icon size="18" color="primary">mdi-magnify</v-icon>
                        </v-avatar>
                        <div class="flex-grow-1">
                            <div class="text-body-2 font-weight-bold text-on-primary mb-1">Posouzení poptávky</div>
                            <div class="text-body-2 text-on-primary opacity-90">Technik posoudí vaši poptávku a
                                dostupnost
                                termínů.</div>
                        </div>
                    </div>
                    <div class="d-flex align-start mb-3 contact-step">
                        <v-avatar size="32" color="black" class="mr-3 flex-shrink-0">
                            <v-icon size="18" color="primary">mdi-phone-outline</v-icon>
                        </v-avatar>
                        <div class="flex-grow-1">
                            <div class="text-body-2 font-weight-bold text-on-primary mb-1">Upřesnění detailů</div>
                            <div class="text-body-2 text-on-primary opacity-90">Pokud je potřeba, zavoláme vám pro
                                upřesnění
                                detailů.</div>
                        </div>
                    </div>
                    <div class="d-flex align-start contact-step">
                        <v-avatar size="32" color="black" class="mr-3 flex-shrink-0">
                            <v-icon size="18" color="primary">mdi-email-check-outline</v-icon>
                        </v-avatar>
                        <div class="flex-grow-1">
                            <div class="text-body-2 font-weight-bold text-on-primary mb-1">Nezávazná kalkulace</div>
                            <div class="text-body-2 text-on-primary opacity-90">Zašleme vám nezávaznou kalkulaci na
                                email.
                            </div>
                        </div>
                    </div>
                </v-card>
                <!-- Standard Swifty Info Box with Enhanced Design -->
                <v-card color="surface" flat class="pa-5 standard-card position-relative overflow-hidden elevation-2">
                    <div class="standard-card-accent"></div>
                    <v-row>
                        <v-col>
                            <div class="d-flex align-center mb-4">
                                <h3 class="text-h4 font-weight-bold text-uppercase mb-0">STANDARD SWIFTY
                                </h3>
                            </div>
                        </v-col>
                    </v-row>
                    <v-row no-gutters class="align-stretch">
                        <v-col class="d-flex align-start mb-3">
                            <v-icon color="primary" size="20" class="mr-3 mt-1">mdi-clock-fast</v-icon>
                            <div>
                                <div class="text-body-2 font-weight-bold">Rychlá realizace</div>
                                <div class="text-caption text-grey">Do 72 hodin od schválení</div>
                            </div>
                        </v-col>
                        <v-col class="d-flex align-start mb-3">
                            <v-icon color="primary" size="20" class="mr-3 mt-1">mdi-shield-check</v-icon>
                            <div>
                                <div class="text-body-2 font-weight-bold">Záruka kvality</div>
                                <div class="text-caption text-grey">5 let záruka na práci</div>
                            </div>
                        </v-col>
                        <v-col class="d-flex align-start">
                            <v-icon color="primary" size="20" class="mr-3 mt-1">mdi-cash-check</v-icon>
                            <div>
                                <div class="text-body-2 font-weight-bold">Férová cena</div>
                                <div class="text-caption text-grey">Bez skrytých poplatků</div>
                            </div>
                        </v-col>
                    </v-row>
                </v-card>
            </v-col>
            <v-spacer></v-spacer>
            <!-- Contact Form -->
            <v-col cols="12" lg="5" class="d-flex">
                <v-card color="surface" flat class="pa-8 flex-grow-1 d-flex flex-column">
                    <v-form ref="contactForm" class="d-flex flex-column flex-grow-1">
                        <v-row class="mb-4">
                            <v-col cols="6">
                                <span class="text-primary text-body-2 font-weight-medium">Jméno a příjmení</span>
                                <v-text-field v-model="contactFormData.name" placeholder="Jan Novák"
                                    variant="solo-filled" density="compact" bg-color="grey-darken-3" hide-details flat>
                                    <template v-slot:prepend-inner>
                                        <v-icon size="small" color="grey">mdi-account</v-icon>
                                    </template>
                                </v-text-field>
                            </v-col>
                            <v-col cols="6">
                                <span class="text-primary text-body-2 font-weight-medium">Název firmy</span>
                                <v-text-field v-model="contactFormData.company" placeholder="Firma s.r.o."
                                    variant="solo-filled" density="compact" bg-color="grey-darken-3" hide-details flat>
                                    <template v-slot:prepend-inner>
                                        <v-icon size="small" color="grey">mdi-domain</v-icon>
                                    </template>
                                </v-text-field>
                            </v-col>
                            <v-col cols="6">
                                <span class="text-primary text-body-2 font-weight-medium">Telefon</span>
                                <v-text-field v-model="contactFormData.phone" placeholder="+420 123 456 789"
                                    variant="solo-filled" density="compact" bg-color="grey-darken-3" hide-details flat>
                                    <template v-slot:prepend-inner>
                                        <v-icon size="small" color="grey">mdi-phone</v-icon>
                                    </template>
                                </v-text-field>
                            </v-col>
                            <v-col cols="6">
                                <span class="text-primary text-body-2 font-weight-medium">Email</span>
                                <v-text-field v-model="contactFormData.email" placeholder="jan@firma.cz"
                                    variant="solo-filled" density="compact" bg-color="grey-darken-3" hide-details flat>
                                    <template v-slot:prepend-inner>
                                        <v-icon size="small" color="grey">mdi-email</v-icon>
                                    </template>
                                </v-text-field>
                            </v-col>
                        </v-row>
                        <v-spacer></v-spacer>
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
                                <v-btn color="primary" size="default" class="font-weight-bold text-uppercase px-6">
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

// Get selected service from services array
const getSelectedService = computed(() => {
    return services.value.find(s => s.id === selectedServiceTab.value) || services.value[0];
});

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
    },
    {
        id: 'antistaticke',
        category: 'SPECIÁLNÍ ŘEŠENÍ',
        title: 'Antistatické podlahy',
        image: '/fotecky/SP2.png',
        showcase: {
            title: 'OCHRANA CITLIVÝCH ZAŘÍZENÍ',
            duration: '60h',
            mode: 'za provozu'
        },
        features: [
            {
                icon: 'mdi-lightning-bolt',
                title: 'Elektrostatická ochrana',
                description: 'Antistatické podlahy jsou ideální pro elektronické výrobny, datová centra a laboratoře. Účinně odvádějí elektrický náboj a chrání citlivá zařízení.'
            },
            {
                icon: 'mdi-check-circle',
                title: 'Certifikované řešení',
                description: 'Splňují mezinárodní normy a standardy pro elektrostatickou bezpečnost. Vhodné pro farmaceutický, mikroelektronický a elektrotechnický průmysl.'
            },
            {
                icon: 'mdi-shield-check',
                title: 'Trvale efektivní',
                description: 'Dlouhodobá účinnost bez degradace vlastností. Pravidelné testování zajišťuje, že podlaha zůstává antistaticky aktivní po dobu své životnosti.'
            }
        ],
        footer: [
            {
                title: 'Elektrovodivost',
                description: 'Antistatické podlahy mají kontrolovanou elektrovodivost dle normy IEC 61340-5-1.'
            },
            {
                title: 'Bezpečnost',
                description: 'Zvyšují bezpečnost zaměstnanců a ochranu před elektrickým výbojem v kritických prostředích.'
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
        title: 'Epoxidová podlaha v továrně',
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
        title: 'Polyuretanová podlaha v skladě',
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
        title: 'Oprava podlahy v provozu',
        description: 'Rychlá oprava bez omeznění provozu v obchodním centru',
        image: '/fotecky/SP.png',
        showcase: {
            title: 'EXPRESNÍ OPRAVA V OBCHODNÍM CENTRU',
            duration: '24h',
            mode: 'víkend'
        }
    },
    {
        id: 4,
        title: 'Nová podlaha v výrobní hali',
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
    slideCarousel,
    isTransitioning,
    activeCards
} = useCarousel(services);

// Track current carousel position for indicators
const currentCarouselPosition = ref(1);

// Project detail modal
const selectedProject = ref(null);
const showProjectModal = ref(false);

const openProjectDetails = (service) => {
    selectedServiceTab.value = service.id;
    showProjectModal.value = true;
};

const closeProjectModal = () => {
    showProjectModal.value = false;
    setTimeout(() => {
        selectedProject.value = null;
    }, 300);
};

// Navigate between projects in modal
const navigateProject = (direction) => {
    if (!selectedProject.value) return;
    
    const currentIndex = projects.value.findIndex(p => p.id === selectedProject.value.id);
    let nextIndex;
    
    if (direction === 'next') {
        nextIndex = (currentIndex + 1) % projects.value.length;
    } else {
        nextIndex = (currentIndex - 1 + projects.value.length) % projects.value.length;
    }
    
    selectedProject.value = projects.value[nextIndex];
};

// Navigate between services in modal
const navigateService = (direction) => {
    const currentIndex = services.value.findIndex(s => s.id === selectedServiceTab.value);
    let nextIndex;
    
    if (direction === 'next') {
        nextIndex = (currentIndex + 1) % services.value.length;
    } else {
        nextIndex = (currentIndex - 1 + services.value.length) % services.value.length;
    }
    
    selectedServiceTab.value = services.value[nextIndex].id;
};

// Update carousel position on slide
const handleCarouselSlide = (direction) => {
    slideCarousel(direction);
};

// Watch activeCards to update position indicator
watch(
    activeCards,
    (newActiveCards) => {
        if (newActiveCards && newActiveCards.length > 0) {
            // The first active card index corresponds to the position
            // Since indices are modulo length, we get the actual position
            currentCarouselPosition.value = (newActiveCards[0] % projects.value.length) + 1;
        }
    },
    { deep: true }
);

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

    // Services section animations with ScrollTrigger
    // Showcase banner
    $gsap.utils.toArray('.animate-fade-in-scroll').forEach((el) => {
        $gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 80%',
                once: true,
                onEnter: () => {
                    el.style.animationPlayState = 'running';
                }
            },
            onStart: () => {
                el.style.animationPlayState = 'running';
            }
        });
    });

    // Slide up animations
    $gsap.utils.toArray('.animate-slide-up-scroll').forEach((el) => {
        $gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 80%',
                once: true,
                onEnter: () => {
                    el.style.animationPlayState = 'running';
                }
            }
        });
    });

    // Scale in animations
    $gsap.utils.toArray('.animate-scale-in-scroll').forEach((el) => {
        $gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 80%',
                once: true,
                onEnter: () => {
                    el.style.animationPlayState = 'running';
                }
            }
        });
    });

    // Slide in left animations
    $gsap.utils.toArray('.animate-slide-in-left-scroll').forEach((el) => {
        $gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 80%',
                once: true,
                onEnter: () => {
                    el.style.animationPlayState = 'running';
                }
            }
        });
    });

    // Slide in right animations
    $gsap.utils.toArray('.animate-slide-in-right-scroll').forEach((el) => {
        $gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 80%',
                once: true,
                onEnter: () => {
                    el.style.animationPlayState = 'running';
                }
            }
        });
    });

    // Fade in up animations for feature cards
    $gsap.utils.toArray('.animate-fade-in-up-scroll').forEach((el) => {
        $gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    el.style.animationPlayState = 'running';
                }
            }
        });
    });
});

</script>

<style scoped>
/* Hero Section - Minimal Custom CSS */
.hero-section {
    min-height: 100vh;
    background: rgb(var(--v-theme-background));
    position: relative;
}

/* Desktop Hero */
.hero-content-wrapper {
    z-index: 2;
    min-height: 100vh;
    display: flex;
    align-items: center;
}

.hero-text-column {
    background: rgb(var(--v-theme-background));
    z-index: 3;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.hero-title {
    line-height: 1.1;
    letter-spacing: -0.02em;
}

.hero-subtitle {
    opacity: 0.9;
    line-height: 1.5;
}

.hero-stats {
    display: flex;
    align-items: center;
    gap: 0;
}

.stat-item {
    padding: 0 24px;
}

.stat-value {
    display: block;
    line-height: 1;
    margin-bottom: 4px;
}

.stat-label {
    white-space: nowrap;
}

.stat-divider {
    width: 1px;
    height: 40px;
    background: rgba(var(--v-border-color), var(--v-border-opacity));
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

.hero-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.hero-image-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg,
            rgba(var(--v-theme-background), 0.3) 0%,
            transparent 100%);
    pointer-events: none;
}

/* Mobile Hero */
.hero-mobile {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.hero-mobile-image {
    width: 100%;
    position: relative;
}

.hero-mobile-img {
    width: 100%;
    height: 100%;
}

.hero-mobile-image-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom,
            transparent 0%,
            rgba(var(--v-theme-background), 0.4) 80%,
            rgb(var(--v-theme-background)) 100%);
}

.hero-mobile-content {
    background: rgb(var(--v-theme-background));
    flex: 1;
}

.hero-mobile-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-top: 8px;
}

.stat-item-mobile {
    padding: 12px 8px;
}

.scroll-indicator {
    z-index: 10;
}

.line-height-tight {
    line-height: 1.1;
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

    0%,
    100% {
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

/* ==================== SCROLL TRIGGERED ANIMATIONS ==================== */
/* These animations are triggered when elements enter the viewport */

@keyframes slideInLeft {
    from {
        opacity: 0;
        transform: translateX(-50px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(50px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes scaleInSmooth {
    from {
        opacity: 0;
        transform: scale(0.9);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}

.animate-fade-in-scroll {
    animation: fadeIn 0.8s ease-out forwards;
    animation-play-state: paused;
}

.animate-slide-up-scroll {
    animation: slideUp 0.8s ease-out forwards;
    animation-play-state: paused;
}

.animate-scale-in-scroll {
    animation: scaleInSmooth 0.8s ease-out forwards;
    animation-play-state: paused;
}

.animate-slide-in-left-scroll {
    animation: slideInLeft 0.8s ease-out forwards;
    animation-play-state: paused;
}

.animate-slide-in-right-scroll {
    animation: slideInRight 0.8s ease-out forwards;
    animation-play-state: paused;
}

.animate-fade-in-up-scroll {
    animation: fadeInUp 0.8s ease-out forwards;
    animation-play-state: paused;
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
.services-section {
    position: relative;
}

/* Enhanced Showcase Banner */
.showcase-banner-wrapper {
    background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
    position: relative;
    min-height: 180px;
    display: flex;
    align-items: center;
}

.showcase-banner-bg {
    position: absolute;
    inset: 0;
    background:
        radial-gradient(circle at 20% 50%, rgba(var(--v-theme-primary), 0.15) 0%, transparent 50%),
        radial-gradient(circle at 80% 50%, rgba(var(--v-theme-primary), 0.1) 0%, transparent 50%);
    z-index: 1;
}

.showcase-banner-grid {
    position: absolute;
    inset: 0;
    background-image:
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 50px 50px;
    z-index: 1;
}

.showcase-title-wrapper {
    position: relative;
    z-index: 2;
}

.showcase-badge {
    display: inline-flex;
    align-items: center;
    padding: 6px 16px;
    background: rgba(var(--v-theme-primary), 0.1);
    border-radius: 20px;
    border: 1px solid rgba(var(--v-theme-primary), 0.3);
    backdrop-filter: blur(10px);
}

.showcase-title {
    position: relative;
    z-index: 2;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    animation: slideInFromLeft 0.8s ease-out;
}

@keyframes slideInFromLeft {
    from {
        opacity: 0;
        transform: translateX(-50px);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

/* Enhanced Realizace Card */
.realizace-card-enhanced {
    border: 2px solid rgba(var(--v-theme-primary), 0.2);
    position: relative;
    z-index: 2;
    transition: all 0.3s ease;
    animation: slideInFromRight 0.8s ease-out;
}

@keyframes slideInFromRight {
    from {
        opacity: 0;
        transform: translateX(50px);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.realizace-card-enhanced:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15) !important;
    border-color: rgba(var(--v-theme-primary), 0.4);
}

.realizace-icon-wrapper {
    position: relative;
}

.realizace-icon-avatar {
    position: relative;
    z-index: 2;
    box-shadow: 0 4px 12px rgba(var(--v-theme-primary), 0.3);
}

.realizace-icon-pulse {
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    background: rgba(var(--v-theme-primary), 0.3);
    animation: pulse 2s ease-in-out infinite;
    z-index: 1;
}

@keyframes pulse {

    0%,
    100% {
        transform: scale(1);
        opacity: 0.5;
    }

    50% {
        transform: scale(1.2);
        opacity: 0;
    }
}

/* Services Tabs Section */
.services-tabs-section {
    position: relative;
    z-index: 2;
}

.services-tabs-row {
    overflow: visible !important;
}

.service-tabs-col {
    overflow: visible !important;
}

.services-sidebar-header {
    animation: fadeInUp 0.6s ease-out;
}

/* Enhanced Service Tabs */
.service-tabs-enhanced {
    background: transparent !important;
    overflow: visible !important;
}

.service-tabs-enhanced :deep(.v-slide-group) {
    overflow: visible !important;
}

.service-tabs-enhanced :deep(.v-slide-group__container) {
    overflow: visible !important;
}

.service-tabs-enhanced :deep(.v-slide-group__content) {
    display: flex;
    flex-direction: column;
    gap: 0;
    overflow: visible !important;
}

.service-tab-enhanced {
    border-radius: 12px;
    border: 2px solid #e0e0e0;
    padding: 20px !important;
    min-height: 100px !important;
    justify-content: flex-start !important;
    text-transform: none !important;
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    position: relative;
    overflow: hidden;
    animation: fadeInUp 0.5s ease-out backwards;
    margin-right: 12px;
}

.service-tab-enhanced:nth-child(1) {
    animation-delay: 0.1s;
}

.service-tab-enhanced:nth-child(2) {
    animation-delay: 0.2s;
}

.service-tab-enhanced:nth-child(3) {
    animation-delay: 0.3s;
}

.service-tab-content {
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    position: relative;
    z-index: 2;
}

.service-tab-number {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    font-size: 18px;
    color: #757575;
    flex-shrink: 0;
    transition: all 0.3s ease;
}

.service-tab-icon {
    color: #bdbdbd;
    transition: all 0.3s ease;
    opacity: 0;
}

.service-tab-icon-active {
    color: rgb(var(--v-theme-primary));
    transition: all 0.3s ease;
    opacity: 1;
    animation: bounceRight 0.6s ease-out;
}

@keyframes bounceRight {
    0% {
        transform: translateX(-10px);
        opacity: 0;
    }

    50% {
        transform: translateX(5px);
    }

    100% {
        transform: translateX(0);
        opacity: 1;
    }
}

.service-tab-indicator {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: linear-gradient(180deg,
            transparent 0%,
            rgb(var(--v-theme-primary)) 50%,
            transparent 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
}

.service-tab-enhanced:hover {
    border-color: rgba(var(--v-theme-primary), 0.3);
    transform: translateX(8px);
    box-shadow: -4px 4px 20px rgba(var(--v-theme-primary), 0.1);
}

.service-tab-enhanced:hover .service-tab-number {
    background: linear-gradient(135deg,
            rgba(var(--v-theme-primary), 0.2) 0%,
            rgba(var(--v-theme-primary), 0.1) 100%);
    color: rgb(var(--v-theme-primary));
}

.service-tab-enhanced:hover .service-tab-icon {
    opacity: 1;
}

.service-tab-active {
    background: linear-gradient(135deg,
            rgba(var(--v-theme-primary), 0.08) 0%,
            rgba(var(--v-theme-primary), 0.02) 100%);
    border-color: rgb(var(--v-theme-primary)) !important;
    border-width: 2px;
    box-shadow: 0 8px 24px rgba(var(--v-theme-primary), 0.15);
}

.service-tab-active .service-tab-number {
    background: linear-gradient(135deg,
            rgb(var(--v-theme-primary)) 0%,
            rgba(var(--v-theme-primary), 0.8) 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(var(--v-theme-primary), 0.4);
}

.service-tab-active .service-tab-indicator {
    opacity: 1;
}

.service-tab-active::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg,
            rgba(var(--v-theme-primary), 0.05) 0%,
            transparent 100%);
    z-index: 1;
}

.realizace-card {
    border-color: rgb(var(--v-theme-primary)) !important;
    border-width: 2px !important;
    background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.05) 0%, rgba(var(--v-theme-primary), 0.02) 100%);
}

/* Enhanced Service Content */
.service-content-enhanced {
    animation: fadeInUp 0.6s ease-out;
}

.service-main-card {
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid rgba(var(--v-theme-primary), 0.1);
    position: relative;
}

.service-main-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg,
            rgb(var(--v-theme-primary)) 0%,
            rgba(var(--v-theme-primary), 0.5) 50%,
            rgb(var(--v-theme-primary)) 100%);
}

/* Feature Cards */
.features-grid {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.feature-card {
    border-radius: 12px;
    border: 2px solid transparent;
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    position: relative;
    overflow: hidden;
    animation: slideInLeft 0.5s ease-out backwards;
}

@keyframes slideInLeft {
    from {
        opacity: 0;
        transform: translateX(-30px);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.feature-card:hover {
    border-color: rgba(var(--v-theme-primary), 0.3);
    transform: translateX(8px);
    box-shadow: -4px 4px 20px rgba(var(--v-theme-primary), 0.15);
}

.feature-card-inner {
    position: relative;
    z-index: 2;
}

.feature-accent {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: linear-gradient(180deg,
            transparent 0%,
            rgb(var(--v-theme-primary)) 50%,
            transparent 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
}

.feature-card:hover .feature-accent {
    opacity: 1;
}

/* Feature Icon */
.feature-icon-wrapper {
    position: relative;
    width: fit-content;
}

.feature-icon-avatar {
    box-shadow: 0 4px 12px rgba(var(--v-theme-primary), 0.25);
    transition: all 0.3s ease;
    position: relative;
    z-index: 2;
}

.feature-card:hover .feature-icon-avatar {
    transform: scale(1.1) rotate(5deg);
    box-shadow: 0 6px 20px rgba(var(--v-theme-primary), 0.35);
}

.feature-icon-glow {
    position: absolute;
    inset: -10px;
    background: radial-gradient(circle, rgba(var(--v-theme-primary), 0.2) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 1;
}

.feature-card:hover .feature-icon-glow {
    opacity: 1;
}

/* Service Image */
.service-image-col {
    position: relative;
    opacity: 1 !important;
    transform: scale(1) !important;
}

.service-image-wrapper {
    position: relative;
    height: 100%;
    overflow: hidden;
}

.service-image {
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.service-main-card:hover .service-image {
    transform: scale(1.08);
}

.service-image-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg,
            rgba(var(--v-theme-primary), 0.15) 0%,
            transparent 50%,
            rgba(0, 0, 0, 0.1) 100%);
    opacity: 0.7;
    transition: opacity 0.3s ease;
}

.service-main-card:hover .service-image-overlay {
    opacity: 0.9;
}

.service-image-corner {
    position: absolute;
    top: 0;
    left: 0;
    width: 80px;
    height: 80px;
    background: rgb(var(--v-theme-primary));
    clip-path: polygon(0 0, 100% 0, 0 100%);
    opacity: 0.9;
}

.service-image-corner::after {
    content: '✓';
    position: absolute;
    top: 8px;
    left: 8px;
    color: white;
    font-size: 18px;
    font-weight: bold;
}

/* Footer Cards */
.service-footer-card {
    border-radius: 12px;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    animation: slideInUp 0.5s ease-out backwards;
    height: 100%;
}

@keyframes slideInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.service-footer-card:hover {
    border-color: rgba(var(--v-theme-primary), 0.3);
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.footer-number-badge {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: linear-gradient(135deg,
            rgba(var(--v-theme-primary), 0.1) 0%,
            rgba(var(--v-theme-primary), 0.05) 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 18px;
    border: 2px solid rgba(var(--v-theme-primary), 0.2);
    transition: all 0.3s ease;
}

.service-footer-card:hover .footer-number-badge {
    background: rgb(var(--v-theme-primary));
    transform: rotate(360deg) scale(1.1);
}

.service-footer-card:hover .footer-number-badge span {
    color: white !important;
}

.footer-card-accent {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg,
            rgb(var(--v-theme-primary)) 0%,
            transparent 100%);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s ease;
}

.service-footer-card:hover .footer-card-accent {
    transform: scaleX(1);
}

/* Mobile Responsiveness */
@media (max-width: 960px) {
    .service-image-wrapper {
        margin-top: 16px;
    }

    .feature-card:hover {
        transform: translateY(-4px);
    }

    .service-image-corner {
        width: 60px;
        height: 60px;
    }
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
    align-items: stretch;
    gap: 20px;
    padding: 32px 0;
    position: relative;
}

.custom-carousel-container {
    flex: 1;
    padding: 8px 0;
    overflow: hidden;
}

.custom-carousel-track {
    display: flex;
    align-items: stretch;
    will-change: transform;
}

.custom-carousel-item {
    flex-shrink: 0;
    padding: 0 12px;
    display: flex;
    align-items: stretch;
}

/* Project Cards Enhanced */
.project-card {
    width: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: rgb(var(--v-theme-surface));
    border: 2px solid rgba(var(--v-theme-primary), 0.1);
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08) !important;
}

.project-card:hover {
    transform: translateY(-12px);
    border-color: rgb(var(--v-theme-primary));
    box-shadow: 0 20px 40px rgba(var(--v-theme-primary-rgb), 0.25) !important;
}

.project-card-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
}

.project-title {
    flex-shrink: 0;
    line-height: 1.3 !important;
    display: flex;
    align-items: center;
}

.project-description {
    flex: 1;
    line-height: 1.5 !important;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
}

.project-card-footer {
    flex-shrink: 0;
    margin-top: auto;
}

.project-image-wrapper {
    overflow: hidden;
    position: relative;
}

.project-image {
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.project-card:hover .project-image {
    transform: scale(1.1);
}

.project-image-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.6) 0%, transparent 50%);
    opacity: 0;
    transition: opacity 0.4s ease;
}

.project-card:hover .project-image-overlay {
    opacity: 1;
}

.project-badge {
    top: 12px;
    right: 12px;
    background: rgba(var(--v-theme-primary-rgb), 0.95);
    padding: 8px;
    border-radius: 50%;
    opacity: 0;
    transform: scale(0);
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.project-card:hover .project-badge {
    opacity: 1;
    transform: scale(1);
}

/* Navigation Buttons */
.carousel-nav-btn {
    z-index: 10;
    background: rgb(var(--v-theme-primary)) !important;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    box-shadow: 0 4px 12px rgba(var(--v-theme-primary-rgb), 0.3) !important;
}

.carousel-nav-btn:hover {
    transform: scale(1.15);
    box-shadow: 0 8px 20px rgba(var(--v-theme-primary-rgb), 0.4) !important;
}

.carousel-nav-btn:active {
    transform: scale(0.95);
}

.carousel-nav-prev {
    margin-left: -28px;
}

.carousel-nav-next {
    margin-right: -28px;
}

/* Mobile UX Enhancements */
.swipe-hint-card {
    position: relative;
    overflow: hidden;
    animation: swipeHintPulse 2s ease-in-out infinite;
    border-radius: 12px;
}

.swipe-hint-icon {
    animation: swipeIconSlide 1.5s ease-in-out infinite;
}

@keyframes swipeHintPulse {
    0%, 100% {
        box-shadow: 0 0 0 0 rgba(var(--v-theme-primary), 0.4);
    }

    50% {
        box-shadow: 0 0 0 8px rgba(var(--v-theme-primary), 0);
    }
}

@keyframes swipeIconSlide {
    0%, 100% {
        transform: translateX(0);
    }

    50% {
        transform: translateX(4px);
    }
}

/* Mobile Scroll Cue */
.scroll-cue-mobile {
    animation: scrollBounce 2s ease-in-out infinite;
    display: flex;
    align-items: center;
    justify-content: center;
}

@keyframes scrollBounce {
    0%, 100% {
        transform: translateY(0);
        opacity: 0.8;
    }

    50% {
        transform: translateY(8px);
        opacity: 1;
    }
}

/* Carousel Indicators */
.carousel-indicator {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(var(--v-theme-primary), 0.3);
    transition: all 0.3s ease;
}

.carousel-indicator-active {
    width: 24px;
    border-radius: 4px;
    background: rgb(var(--v-theme-primary));
}

/* Mobile Optimizations */
@media (max-width: 959px) {
    .carousel-nav-btn {
        display: none;
    }

    .custom-carousel-wrapper {
        padding: 16px 0;
    }

    .custom-carousel-container {
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        scroll-behavior: smooth;
        padding: 12px 0;
    }

    .custom-carousel-container::-webkit-scrollbar {
        display: none;
    }

    .custom-carousel-track {
        display: flex;
        align-items: stretch;
    }

    .custom-carousel-item {
        scroll-snap-align: center;
        padding: 0 8px;
        display: flex;
        align-items: stretch;
    }

    .project-card {
        min-height: 420px;
    }

    .project-title {
        font-size: 1rem !important;
    }

    .project-description {
        -webkit-line-clamp: 3;
        font-size: 0.875rem !important;
    }

    .project-image-overlay {
        opacity: 0.5;
    }

    .project-badge {
        opacity: 1;
        transform: scale(1);
    }
}

/* Tablet Optimizations */
@media (min-width: 600px) and (max-width: 959px) {
    .custom-carousel-item {
        padding: 0 10px;
    }
}

/* Large screens */
@media (min-width: 1280px) {
    .custom-carousel-wrapper {
        gap: 24px;
        padding: 40px 0;
    }

    .custom-carousel-item {
        padding: 0 16px;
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

/* Contact Section Enhancements */
.contact-info-card {
    background: linear-gradient(135deg, rgb(var(--v-theme-primary)) 0%, rgba(var(--v-theme-primary-darken-1), 1) 100%) !important;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.contact-info-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(var(--v-theme-primary-rgb), 0.3) !important;
}

.contact-card-decoration {
    position: absolute;
    top: -50px;
    right: -50px;
    width: 150px;
    height: 150px;
    background: rgba(0, 0, 0, 0.1);
    border-radius: 50%;
    pointer-events: none;
}

.contact-step {
    transition: transform 0.2s ease;
}

.contact-step:hover {
    transform: translateX(8px);
}

.standard-card {
    border: 2px solid rgba(var(--v-theme-primary), 0.1);
    transition: all 0.3s ease;
}

.standard-card:hover {
    border-color: rgba(var(--v-theme-primary), 0.3);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1) !important;
}

.standard-card-accent {
    position: absolute;
    top: 0;
    left: 0;
    width: 4px;
    height: 100%;
    background: linear-gradient(to bottom, rgb(var(--v-theme-primary)) 0%, transparent 100%);
}

.standard-feature {
    transition: all 0.2s ease;
    padding: 4px;
    border-radius: 8px;
}

.standard-feature:hover {
    background: rgba(var(--v-theme-primary), 0.05);
    transform: translateX(4px);
}

.standard-image-wrapper {
    position: relative;
}

.standard-image-wrapper::before {
    content: '';
    position: absolute;
    inset: -8px;
    border: 2px solid rgb(var(--v-theme-primary));
    border-radius: 12px;
    opacity: 0.3;
    pointer-events: none;
}

@media (max-width: 959px) {

    .contact-info-card,
    .standard-card {
        margin-bottom: 16px;
    }
}

/* Enhanced Project Detail Modal Styles */
.project-detail-modal :deep(.v-overlay__content) {
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2) !important;
}

.project-detail-card {
    background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%);
    overflow: hidden;
}

.project-modal-header {
    height: 70px;
    background: linear-gradient(90deg, rgb(var(--v-theme-primary)) 0%, rgba(var(--v-theme-primary), 0.85) 50%, rgb(var(--v-theme-primary)) 100%);
    position: relative;
    overflow: hidden;
    border-bottom: 3px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.project-header-gradient {
    position: absolute;
    inset: 0;
    background: 
        radial-gradient(circle at 0% 50%, rgba(255, 255, 255, 0.15), transparent 50%),
        radial-gradient(circle at 100% 0%, rgba(255, 255, 255, 0.1), transparent 60%);
}

.header-left,
.header-right {
    display: flex;
    align-items: center;
}

.project-counter {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    color: white;
}

.counter-label {
    opacity: 0.85;
    font-size: 10px;
    letter-spacing: 0.5px;
}

.counter-value {
    font-size: 18px;
    font-weight: 700;
    line-height: 1;
}

.close-btn {
    color: white !important;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.close-btn:hover {
    background: rgba(255, 255, 255, 0.2) !important;
    transform: rotate(90deg);
}

.nav-btn {
    color: white !important;
    background: rgba(255, 255, 255, 0.15) !important;
    border-radius: 8px !important;
    transition: all 0.3s ease;
}

.nav-btn:hover {
    background: rgba(255, 255, 255, 0.3) !important;
    transform: scale(1.1);
}

/* Mobile Responsive Header */
@media (max-width: 599px) {
    .project-modal-header {
        display: none !important;
    }

    .project-detail-card {
        border-radius: 0 !important;
    }
}

@media (max-width: 959px) {
    .project-modal-header {
        display: none !important;
    }
}

.project-image-section {
    background: #f0f0f0;
}

.project-image-container {
    position: relative;
    overflow: hidden;
    height: 500px;
}

.project-detail-image {
    transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.project-image-hover:hover {
    transform: scale(1.05);
}

.project-image-overlay-enhanced {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.3) 100%);
    pointer-events: none;
}

.badge-animate {
    animation: slideInUp 0.5s ease-out;
}

@keyframes slideInUp {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.project-content-section {
    background: white;
    overflow-y: auto;
    max-height: 500px;
}

.project-detail-content {
    display: flex;
    flex-direction: column;
}

.title-gradient {
    background: linear-gradient(135deg, rgb(var(--v-theme-primary)) 0%, rgba(var(--v-theme-primary), 0.8) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.duration-chip {
    background: rgba(var(--v-theme-primary), 0.1) !important;
    color: rgb(var(--v-theme-primary)) !important;
    font-weight: 600;
}

.line-height-relaxed {
    line-height: 1.6;
    color: rgba(0, 0, 0, 0.7);
}

.project-metrics {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    background: rgba(var(--v-theme-primary), 0.05);
    padding: 16px;
    border-radius: 8px;
}

.metric-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 8px;
}

.metric-icon {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(var(--v-theme-primary), 0.1);
    border-radius: 8px;
}

.highlights-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
}

.highlight-item {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 12px;
    background: rgba(var(--v-theme-primary), 0.05);
    border-radius: 8px;
    transition: all 0.3s ease;
}

.highlight-item:hover {
    background: rgba(var(--v-theme-primary), 0.1);
    transform: translateX(4px);
}

.highlight-icon {
    flex-shrink: 0;
    margin-top: 2px;
}

.cta-btn-primary {
    background: linear-gradient(90deg, rgb(var(--v-theme-primary)) 0%, rgba(var(--v-theme-primary), 0.9) 100%) !important;
    box-shadow: 0 4px 12px rgba(var(--v-theme-primary), 0.3) !important;
    transition: all 0.3s ease;
}

.cta-btn-primary:hover {
    box-shadow: 0 8px 20px rgba(var(--v-theme-primary), 0.4) !important;
    transform: translateY(-2px);
}

.confidence-badge {
    background: rgba(var(--v-theme-primary), 0.08);
    border-left: 4px solid rgb(var(--v-theme-primary));
    border-radius: 8px;
}

/* Mobile Responsive Adjustments */
@media (max-width: 959px) {
    .project-metrics {
        grid-template-columns: 1fr;
    }

    .highlights-list {
        grid-template-columns: 1fr;
    }

    .project-image-container {
        height: 300px;
    }

    .project-content-section {
        max-height: none;
    }

    .project-detail-content {
        padding: 24px !important;
    }

    .nav-btn {
        display: flex !important;
    }
}

@media (max-width: 599px) {
    .project-detail-modal :deep(.v-overlay__scrim) {
        animation: fadeIn 0.2s ease-in-out;
    }

    .project-detail-card {
        border-radius: 0 !important;
        height: 100vh !important;
        max-height: 100vh !important;
        overflow: hidden !important;
        display: flex !important;
        flex-direction: column !important;
    }

    .modal-content-row {
        flex: 1 !important;
        overflow-y: auto !important;
        flex-wrap: wrap !important;
        align-content: flex-start !important;
    }

    .project-image-section {
        flex-shrink: 0 !important;
        max-height: 250px !important;
    }

    .project-image-container {
        height: 250px !important;
        max-height: 250px !important;
        flex-shrink: 0 !important;
    }

    .project-image-container .v-img {
        height: 250px !important;
        max-height: 250px !important;
    }

    .project-detail-content {
        padding: 16px !important;
    }

    .project-content-section {
        flex-shrink: 0 !important;
    }

    .project-metrics {
        grid-template-columns: 1fr;
        padding: 12px;
        gap: 12px;
    }

    .metric-item {
        flex-direction: row;
        text-align: left;
        align-items: flex-start;
    }

    .metric-icon {
        flex-shrink: 0;
        width: 36px;
        height: 36px;
    }

    .highlights-list {
        grid-template-columns: 1fr;
    }

    .title-gradient {
        font-size: 1.5rem !important;
    }

    .text-h6 {
        font-size: 0.9rem !important;
    }
}
</style>