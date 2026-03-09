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
    title: 'Podlahy Swifty | Průmyslové podlahy a epoxidové nátěry',
    description:
        'Specializujeme se na průmyslové podlahy, epoxidové nátěry a polyuretanové povrchy. Realizace za provozu, záruka kvality.',
    ogTitle: 'Podlahy Swifty',
    ogDescription: 'Průmyslové podlahy, epoxidové nátěry, realizace za provozu.',
    ogImage: '/logo_light_mode.png',
})
</script>
