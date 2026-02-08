<template>
    <!-- Hero Section -->
    <HeroSection />

    <!-- Timeline Section -->
    <TimelineSection />

    <!-- Services Section -->
    <SectionTitle title="Naše Práce" />
    <ProjectsSection :services="projects" />

    <!-- Why Us Section -->
    <WhyUsSection />

    <!-- Technology Section -->
    <section id="nase-technologie">
        <SectionTitle title="Naše Technologie" />
        <ServicesSection/>
    </section>

    <!-- About Section -->
    <AboutSection />

    <!-- Contact Section -->
    <ContactSection />
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import ProjectsSection from '~/components/ProjectsSection.vue';

// Composables
useScrollAnimations();

const { $gsap } = useNuxtApp();

// Services data
const projects = ref([
    {
        id: 'vyroba-skoda',
        category: 'VÝROBNÍ HALA',
        title: 'Škoda Auto - Montážní linka',
        image: '/fotecky/LP.png',
        showcase: {
            title: 'REKONSTRUKCE MONTÁŽNÍ LINKY ZA PLNÉHO PROVOZU',
            duration: '72h',
            mode: 'nonstop'
        },
        features: [
            {
                icon: 'mdi-factory',
                title: '2 500 m² plochy',
                description: 'Kompletní rekonstrukce epoxidové podlahy v hlavní montážní hale. Práce probíhaly ve třech etapách bez přerušení výroby.'
            },
            {
                icon: 'mdi-clock-fast',
                title: 'Realizace o víkendu',
                description: 'Celá zakázka byla dokončena během prodlouženého víkendu. Výroba mohla pokračovat již v pondělí ráno bez jakýchkoliv omezení.'
            },
            {
                icon: 'mdi-shield-check',
                title: 'Antistatická úprava',
                description: 'Speciální antistatická vrstva pro ochranu elektronických komponent. Podlaha splňuje normu IEC 61340-5-1 pro ESD ochranu.'
            }
        ],
        footer: [
            {
                title: 'Dokončeno',
                description: 'Září 2025 - Mladá Boleslav'
            },
            {
                title: 'Záruka',
                description: '10 let na celistvost povrchu'
            }
        ]
    },
    {
        id: 'logistika-dhl',
        category: 'LOGISTICKÉ CENTRUM',
        title: 'DHL - Distribuční sklad',
        image: '/fotecky/SP2.png',
        showcase: {
            title: 'NOVÁ PODLAHA PRO HIGH-BAY SKLAD',
            duration: '14 dní',
            mode: 'etapově'
        },
        features: [
            {
                icon: 'mdi-warehouse',
                title: '8 000 m² skladu',
                description: 'Instalace vysoce odolné polyuretanové podlahy v novém distribučním centru. Podlaha je dimenzována pro provoz vysokozdvižných vozíků.'
            },
            {
                icon: 'mdi-truck-fast',
                title: 'Odolnost proti otěru',
                description: 'Speciální povrchová úprava zajišťuje minimální opotřebení i při intenzivním provozu 24/7. Životnost přes 15 let.'
            },
            {
                icon: 'mdi-format-paint',
                title: 'Značení zón',
                description: 'Barevné rozlišení skladových zón, bezpečnostních koridorů a pěších tras. Vše dle firemních standardů DHL.'
            }
        ],
        footer: [
            {
                title: 'Dokončeno',
                description: 'Červen 2025 - Praha-Ruzyně'
            },
            {
                title: 'Certifikace',
                description: 'ISO 9001 realizace'
            }
        ]
    },
    {
        id: 'nemocnice-motol',
        category: 'ZDRAVOTNICTVÍ',
        title: 'FN Motol - Operační sály',
        image: '/fotecky/OSHP.png',
        showcase: {
            title: 'STERILNÍ PODLAHA PRO OPERAČNÍ SÁLY',
            duration: '5 dní',
            mode: 'o víkendu'
        },
        features: [
            {
                icon: 'mdi-hospital-building',
                title: '6 operačních sálů',
                description: 'Kompletní obnova podlah na 6 operačních sálech včetně zázemí. Bezešvý povrch pro maximální hygienu a snadnou dezinfekci.'
            },
            {
                icon: 'mdi-bacteria',
                title: 'Antibakteriální úprava',
                description: 'Speciální antibakteriální přísada v epoxidové směsi. Aktivně potlačuje růst bakterií a mikroorganismů na povrchu.'
            },
            {
                icon: 'mdi-water-off',
                title: 'Vodotěsné napojení',
                description: 'Bezešvé napojení podlahy na stěny pomocí zaoblených soklů. Eliminuje riziko průniku vlhkosti a usnadňuje čištění.'
            }
        ],
        footer: [
            {
                title: 'Dokončeno',
                description: 'Březen 2025 - Praha 5'
            },
            {
                title: 'Certifikace',
                description: 'Atest pro zdravotnictví'
            }
        ]
    },
    {
        id: 'datacenter-o2',
        category: 'IT INFRASTRUKTURA',
        title: 'O2 - Datové centrum',
        image: '/fotecky/SP2.png',
        showcase: {
            title: 'ESD PODLAHA PRO SERVEROVNU',
            duration: '10 dní',
            mode: 'noční směny'
        },
        features: [
            {
                icon: 'mdi-server',
                title: '1 200 m² serverovny',
                description: 'Instalace vodivé antistatické podlahy v hlavní serverové hale. Odvod statického náboje chrání citlivou elektroniku.'
            },
            {
                icon: 'mdi-lightning-bolt-circle',
                title: 'ESD ochrana',
                description: 'Podlaha splňuje nejpřísnější normy pro elektrostatickou ochranu. Odpor povrchu 10⁵-10⁸ Ω zajišťuje bezpečný odvod náboje.'
            },
            {
                icon: 'mdi-thermometer',
                title: 'Teplotní stabilita',
                description: 'Materiál odolává teplotním výkyvům v klimatizovaném prostředí. Žádné praskání ani deformace při změnách teploty.'
            }
        ],
        footer: [
            {
                title: 'Dokončeno',
                description: 'Listopad 2025 - Praha 3'
            },
            {
                title: 'Měření',
                description: 'Certifikované ESD testy'
            }
        ]
    }
]);

// GSAP animations for scroll-triggered elements
onMounted(() => {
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
});
</script>

<style scoped>
/* Most styles are now in component files */
.services-section {
    position: relative;
}
</style>
