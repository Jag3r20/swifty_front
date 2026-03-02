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
        <ServicesSection />
    </section>

    <!-- About Section -->
    <AboutSection />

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
