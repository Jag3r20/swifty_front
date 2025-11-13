<template>
    <v-container fluid class="pa-0" id="hero" height="100vh">
        <v-row class="d-flex flex-row align-center justify-center h-100 pa-4">
            <v-col>
                <v-card variant="text" elevation="0" rounded="0" class="text-left">
                    <h1 class="text-h1 font-weight-bold text-primary">Podlahy Swifty</h1>
                    <h2 class="text-h2 ">Podlaha, která vydrží. realizace, která nezastaví váš provoz.</h2>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-container fluid class="pa-0 ma-0 pt-8">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-2 px-16 title-card">
                    <v-card-title class="text-h5 font-weight-bold">
                        <span>Průběh spolupráce</span>
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-container fluid class="pa-0" id="prubeh-spoluprace">
        <v-row class="my-16">
            <v-col cols="12" md="4" @mouseenter="timelineItemHover" @mouseleave="timelineItemUnhover"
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
            <v-col cols="12" md="4" @mouseenter="timelineItemHover" @mouseleave="timelineItemUnhover"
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
            <v-col cols="12" md="4" @mouseenter="timelineItemHover" @mouseleave="timelineItemUnhover"
                class="text-center timeline-item">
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
            <v-btn color="primary" rounded size="x-large" class="text-center" href="#kontakt">
                Začít<br>Spolupráci
            </v-btn>
        </v-row>
    </v-container>

    <v-container fluid class="pa-0 ma-0 pt-16">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-2 px-16 title-card">
                    <v-card-title class="text-h5 font-weight-bold">
                        <span>Proč My</span>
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
                        <v-card color="secondary" elevation="0" rounded="lg" @mouseenter="infoCardHover"
                            @mouseleave="infoCardUnhover" class="info-card pa-4 position-relative">
                            <v-icon color="background" size="large"
                                :class="index === 3 ? 'card-icon-bottom-right' : 'card-icon-top-right'">{{ card.icon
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
    <v-container fluid class="pa-0 ma-0 pt-16">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-2 px-16 title-card">
                    <v-card-title class="text-h5 font-weight-bold">
                        <span>Naše Práce</span>
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-container fluid class="pa-0" id="nase-prace">
        <v-row class="mb-8">
            <v-col cols="12" class="text-center">
                <h2 class="text-h2 font-weight-bold text-on-surface">Co nabízíme</h2>
                <h4 class="text-primary text-h6 mb-2">Od oprav až po výstavbu nových podlah</h4>
            </v-col>
        </v-row>
        <v-row class="align-center justify-center">
            <v-col cols="auto" class="d-flex align-center">
                <v-btn icon color="primary" size="large" @click="previousProject" elevation="2">
                    <v-icon>mdi-chevron-left</v-icon>
                </v-btn>
            </v-col>
            <v-col cols="auto" style="max-width: calc(100vw - 200px);">
                <div class="projects-slider" ref="sliderRef">
                    <div class="slider-track" :style="sliderStyle">
                        <v-card v-for="(project, index) in extendedProjects" :key="`${project.id}-${index}`" elevation="4" rounded="lg"
                            class="project-card">
                            <v-img :src="project.image" :alt="project.title" height="300" cover
                                class="project-image">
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
            <v-col cols="auto" class="d-flex align-center">
                <v-btn icon color="primary" size="large" @click="nextProject" elevation="2">
                    <v-icon>mdi-chevron-right</v-icon>
                </v-btn>
            </v-col>
        </v-row>
    </v-container>
    <v-container fluid class="pa-0 ma-0 pt-16">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" elevation="0" rounded="0" class="py-2 px-16 title-card">
                    <v-card-title class="text-h5 font-weight-bold">
                        <span>O-Nás</span>
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-container class="py-16" id="o-nas">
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

<script setup>
import { ref, onMounted, computed } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = ref([
    {
        id: 1,
        title: 'Epoxidová Podlaha v Továrně',
        description: 'Realizace odolné epoxidové podlahy v průmyslové továrně pro zvýšení trvanlivosti a snadné údržby.',
        image: '/fotecky/LP.png',
    },
    {
        id: 2,
        title: 'Polyuretanová Podlaha v Skladě',
        description: 'Instalace hladké polyuretanové podlahy ve skladu pro zlepšení bezpečnosti a efektivity práce.',
        image: '/fotecky/PSO.png',
    },
    {
        id: 3,
        title: 'Oprava Podlahy v Obchodním Centru',
        description: 'Rychlá a efektivní oprava poškozené podlahe v rušném obchodním centru s minimálním narušením provozu.',
        image: '/fotecky/SP.png',
    },
    {
        id: 4,
        title: 'Nová Podlaha v Výrobní Hali',
        description: 'Kompletní pokládka nové podlahy v moderní výrobní hale s důrazem na kvalitu a trvanlivost.',
        image: '/fotecky/SP2.png',
    },
]);

const additionalImages = ref([
    { src: '/fotecky/LP.png', alt: 'Naše práce 1' },
    { src: '/fotecky/SP2.png', alt: 'Naše práce 2' },
]);

// Slider state
const currentIndex = ref(0);
const cardsToShow = ref(3);
const sliderRef = ref(null);
const cardWidth = ref(360);
const gap = ref(20);

// Create extended array for infinite scroll effect
const extendedProjects = computed(() => {
    return [...projects.value, ...projects.value, ...projects.value];
});

const isTransitioning = ref(false);

const sliderStyle = computed(() => {
    const offset = (currentIndex.value + projects.value.length) * (cardWidth.value + gap.value);
    return {
        transform: `translateX(-${offset}px)`,
        transition: isTransitioning.value ? 'none' : 'transform 0.5s ease-in-out'
    };
});

const nextProject = () => {
    if (isTransitioning.value) return;
    
    currentIndex.value++;
    
    // Check if we need to loop back
    if (currentIndex.value >= projects.value.length) {
        // Wait for animation to complete, then reset
        setTimeout(() => {
            isTransitioning.value = true;
            currentIndex.value = 0;
            
            // Re-enable transition on next frame
            requestAnimationFrame(() => {
                setTimeout(() => {
                    isTransitioning.value = false;
                }, 50);
            });
        }, 500);
    }
};

const previousProject = () => {
    if (isTransitioning.value) return;
    
    currentIndex.value--;
    
    // Check if we need to loop forward
    if (currentIndex.value < 0) {
        // Wait for animation to complete, then reset
        setTimeout(() => {
            isTransitioning.value = true;
            currentIndex.value = projects.value.length - 1;
            
            // Re-enable transition on next frame
            requestAnimationFrame(() => {
                setTimeout(() => {
                    isTransitioning.value = false;
                }, 50);
            });
        }, 500);
    }
};

const infoCards = ref([
    { title: 'BEZ OMEZENÍ', icon: 'mdi-cancel', content: 'Pracujeme, zatímco vy fungujete dál.\nMontáž plánujeme tak, aby váš provoz nemusel stát.' },
    { title: 'RYCHLOST', icon: 'mdi-lightning-bolt', content: 'Dodržujeme termíny, ne výmluvy.\nPodlahy realizujeme efektivně a bez zbytečných průtahů.' },
    { title: 'KVALITA', icon: 'mdi-wall', content: 'Každý detail má své místo.\nPoužíváme prověřené materiály a dbáme na precizní zpracování.' },
    { title: 'SPOLUPRÁCE', icon: 'mdi-hand-heart', content: 'Záleží nám na tom, abyste byli spokojení.\nNasloucháme, radíme a hledáme nejlepší řešení společně s vámi.' },
]);

const timelineItemHover = (event) => {
    const item = event.currentTarget;
    gsap.to(item.children, {
        '--shadow-x': '50px',
        scale: 1.1,
        duration: 1,
        ease: 'power4.out',
    });
};

const timelineItemUnhover = (event) => {
    const item = event.currentTarget;
    gsap.to(item.children, {
        '--shadow-x': '10px',
        scale: 1,
        duration: 1,
        ease: 'power4.out',
    });
};

const infoCardHover = (event) => {
    const card = event.currentTarget;
    gsap.to(card, {
        scale: 1.02,
        rotateZ: 1,
        duration: 0.7,
        ease: 'power4.out',
    });
};

const infoCardUnhover = (event) => {
    const card = event.currentTarget;
    gsap.to(card, {
        scale: 1,
        rotateZ: 0,
        duration: 0.7,
        ease: 'power4.out',
    });
};

// Initialize GSAP animations only on client side
onMounted(() => {
    // Update cards to show based on screen size
    const updateCardsToShow = () => {
        if (window.innerWidth < 600) {
            cardsToShow.value = 1;
        } else if (window.innerWidth < 960) {
            cardsToShow.value = 2;
        } else {
            cardsToShow.value = 3;
        }
    };

    updateCardsToShow();
    window.addEventListener('resize', updateCardsToShow);

    gsap.utils.toArray('.title-card').forEach((card) => {
        gsap.from(card, {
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

    gsap.utils.toArray('.info-card').forEach((card) => {
        gsap.from(card, {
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

    gsap.utils.toArray('.timeline-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 75%',
                once: true,
            },
            y: 100,
            opacity: 0,
            duration: 1 + index * 0.3,
            ease: 'elastic.out',
        });
    });
});

</script>

<style scoped>
.avatar-shadow {
    --shadow-x: 10px;
    --shadow-blur: 0px;
    box-shadow: var(--shadow-x) 10px var(--shadow-blur) rgb(var(--v-theme-primary));
    will-change: transform, box-shadow;
}

.info-card {
    box-shadow: 10px 10px 0 rgb(var(--v-theme-primary)) !important;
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

.projects-carousel {
    background-color: transparent;
}

.projects-slider {
    overflow: hidden;
    width: 100%;
}

.slider-track {
    display: flex;
    gap: 20px;
    width: fit-content;
}

.project-card {
    flex: 0 0 360px;
    max-width: 360px;
    overflow: hidden;
    transition: transform 0.3s ease;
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