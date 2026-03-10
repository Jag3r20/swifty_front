<template>
    <!-- Hero Section -->
    <HeroSection />

    <!-- Projects Section -->
    <section id="nase-prace">
        <SectionTitle title="Naše Práce" />
        <ProjectsSection :services="projects" />
    </section>

    <!-- Why Us Section -->
    <WhyUsSection />

    <!-- Technology Section -->
    <section id="nase-technologie">
        <SectionTitle title="Naše Technologie" />
        <ServicesSection />
    </section>

    <!-- About Section -->
    <AboutSection />

    <!-- Timeline Section -->
    <TimelineSection />

    <!-- Contact Section -->
    <ContactSection />
</template>

<script setup lang="ts">
import { projects } from '~/data/projects'

useSeoMeta({
    title: 'Podlahy Swifty | Rychlé průmyslové podlahy Brno',
    description:
        'Rychlé průmyslové podlahy Brno — epoxidové nátěry a polyuretanové povrchy. Realizace za provozu bez prostojů. Kontaktujte nás pro cenovou nabídku.',
    ogTitle: 'Podlahy Swifty | Rychlé průmyslové podlahy Brno',
    ogDescription: 'Epoxidové nátěry a polyuretanové povrchy. Realizace za provozu, bez prostojů. Podlahy Brno a celá ČR.',
    ogImage: 'https://www.podlahyswifty.cz/logo_light_mode.png',
    ogUrl: 'https://www.podlahyswifty.cz',
    ogType: 'website',
    ogSiteName: 'Podlahy Swifty',
    ogLocale: 'cs_CZ',
    twitterCard: 'summary_large_image',
    twitterTitle: 'Podlahy Swifty | Rychlé průmyslové podlahy Brno',
    twitterDescription: 'Epoxidové nátěry a polyuretanové povrchy. Realizace za provozu, bez prostojů.',
    twitterImage: 'https://www.podlahyswifty.cz/logo_light_mode.png',
})

useHead({
    link: [{ rel: 'canonical', href: 'https://www.podlahyswifty.cz' }],
    script: [{
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: 'Podlahy Swifty',
            url: 'https://www.podlahyswifty.cz',
            logo: 'https://www.podlahyswifty.cz/logo_light_mode.png',
            telephone: '+420 XXX XXX XXX',
            email: 'info@podlahy-swifty.cz',
            description: 'Průmyslové podlahy a epoxidové nátěry. Rychlá realizace za provozu v Brně a po celé ČR.',
            areaServed: [
                { '@type': 'City', name: 'Brno' },
                { '@type': 'Country', name: 'Česká republika' },
            ],
            serviceType: [
                'Průmyslové podlahy',
                'Epoxidové nátěry',
                'Polyuretanové povrchy',
                'Rychlé podlahy Brno',
            ],
        }),
    }],
})
</script>
