<template>
    <v-container fluid class="px-0 py-10 position-relative">
        <!-- Enhanced Dynamic Showcase Banner -->
        <div class="showcase-banner-wrapper position-relative overflow-hidden d-flex align-center animate-fade-in-scroll">
            <div class="showcase-banner-bg position-absolute"></div>
            <div class="showcase-banner-grid position-absolute"></div>

            <v-row class="align-center justify-space-between px-4 px-md-8 py-6 py-md-8 position-relative">
                <v-col cols="12" md="7" class="mb-4 mb-md-0 animate-slide-up-scroll">
                    <div class="position-relative" style="z-index: 2;">
                        <v-chip size="small" color="primary" variant="flat" class="font-weight-bold mb-3">
                            {{ currentProject.category }}
                        </v-chip>
                        <h3 class="text-white text-h5 text-md-h4 font-weight-bold text-uppercase mb-0 showcase-title">
                            {{ currentProject.showcase?.title }}
                        </h3>
                    </div>
                </v-col>
                <v-col cols="12" md="auto" class="animate-scale-in-scroll">
                    <v-card class="bg-background pa-4" elevation="8">
                        <div class="d-flex align-center">
                            <div class="realizace-icon-wrapper position-relative d-flex flex-column justify-center align-center mr-4">
                                <v-avatar size="48" color="primary" class="realizace-icon-avatar position-relative mb-2" style="z-index: 2;">
                                    <v-icon color="white" size="24">mdi-clock-check-outline</v-icon>
                                </v-avatar>
                                <div class="realizace-icon-pulse position-absolute rounded-circle"></div>
                            </div>
                            <div>
                                <div class="text-caption text-grey-darken-1">Doba realizace</div>
                                <div class="d-flex align-center ga-3">
                                    <div class="text-h6 font-weight-bold mb-1">
                                        {{ currentProject.showcase?.duration }}
                                    </div>
                                    <v-chip size="x-small" color="primary" variant="flat" class="font-weight-bold">
                                        {{ currentProject.showcase?.mode }}
                                    </v-chip>
                                </div>
                            </div>
                        </div>
                    </v-card>
                </v-col>
            </v-row>
        </div>

        <!-- Projects Tabs Section -->
        <v-row class="px-4 px-md-8 pt-8 overflow-visible">
            <v-col cols="12" md="4" class="pr-md-6 overflow-visible animate-slide-in-left-scroll">
                <div class="mb-4">
                    <h4 class="text-h5 font-weight-bold mb-2">Naše realizace</h4>
                    <p class="text-body-2 text-grey-darken-1">Prohlédněte si naše dokončené projekty</p>
                </div>

                <v-tabs v-model="selectedProjectTab" direction="vertical" color="primary" class="service-tabs-enhanced bg-transparent overflow-visible">
                    <v-tab v-for="(project, index) in projects" :key="project.id" :value="project.id"
                        class="service-tab-enhanced text-left mb-3 pa-5 position-relative overflow-hidden animate-slide-in-left-scroll"
                        :style="{ 'animation-delay': `${index * 0.15}s` }"
                        :class="{ 'service-tab-active': selectedProjectTab === project.id }">
                        <div class="d-flex align-center ga-4 w-100 position-relative" style="z-index: 2;">
                            <div class="service-tab-number d-flex align-center justify-center rounded-circle font-weight-bold flex-shrink-0">{{ index + 1 }}</div>
                            <div class="flex-grow-1">
                                <div class="text-caption text-primary font-weight-bold text-uppercase mb-1">
                                    {{ project.category }}
                                </div>
                                <div class="text-subtitle-1 font-weight-bold">
                                    {{ project.title }}
                                </div>
                            </div>
                            <v-icon
                                :class="selectedProjectTab === project.id ? 'service-tab-icon-active text-primary' : 'service-tab-icon text-grey-lighten-1'"
                                size="small">
                                mdi-chevron-right
                            </v-icon>
                        </div>
                        <div class="service-tab-indicator position-absolute"></div>
                    </v-tab>
                </v-tabs>
            </v-col>
            <v-col cols="12" md="8" class="animate-slide-in-right-scroll">
                <v-tabs-window v-model="selectedProjectTab">
                    <v-tabs-window-item v-for="project in projects" :key="project.id" :value="project.id">
                        <div class="service-content-enhanced">
                            <!-- Main Content Card -->
                            <v-card class="service-main-card bg-background pa-6 pa-md-8 overflow-hidden position-relative" elevation="0">
                                <v-row no-gutters class="align-stretch">
                                    <!-- Project Details Column -->
                                    <v-col cols="12" md="7" class="pr-6 pr-md-8">
                                        <div class="d-flex align-center ga-2 mb-4">
                                            <v-icon color="primary" size="20">mdi-information-outline</v-icon>
                                            <span class="text-subtitle-2 text-grey-darken-1 font-weight-medium">Detaily projektu</span>
                                        </div>
                                        <div class="d-flex flex-column ga-4">
                                            <v-card v-for="(feature, idx) in project.features" :key="feature.title"
                                                class="feature-card mb-4 bg-surface position-relative overflow-hidden animate-fade-in-up-scroll"
                                                elevation="0" :style="{ 'animation-delay': `${idx * 0.15}s` }">
                                                <div class="pa-4 position-relative" style="z-index: 2;">
                                                    <!-- Icon Circle -->
                                                    <div class="d-flex align-center ga-4 mb-3">
                                                        <v-avatar size="46" color="primary" class="feature-icon-avatar position-relative" style="z-index: 2;">
                                                            <v-icon color="white" size="28">{{ feature.icon }}</v-icon>
                                                        </v-avatar>
                                                        <!-- Title -->
                                                        <h4 class="text-h6 font-weight-bold text-on-surface mb-0">
                                                            {{ feature.title }}
                                                        </h4>
                                                        <div class="feature-icon-glow position-absolute"></div>
                                                    </div>
                                                    <!-- Description -->
                                                    <p class="text-body-2 text-grey-darken-1 mb-0">
                                                        {{ feature.description }}
                                                    </p>
                                                </div>

                                                <!-- Decorative accent -->
                                                <div class="feature-accent position-absolute"></div>
                                            </v-card>
                                        </div>
                                    </v-col>

                                    <!-- Image Column with Enhanced Styling -->
                                    <v-col cols="12" md="5" class="pa-0 position-relative animate-scale-in-scroll">
                                        <v-row>
                                            <v-col>
                                                <div class="position-relative h-100 overflow-hidden">
                                                    <v-img :src="project.image" :alt="project.title" cover height="100%"
                                                        min-height="300" class="service-image">
                                                    </v-img>
                                                    <!-- Gradient Overlay -->
                                                    <div class="service-image-overlay position-absolute"></div>
                                                    <!-- Decorative Corner -->
                                                    <div class="service-image-corner position-absolute bg-primary"></div>
                                                </div>
                                            </v-col>
                                        </v-row>
                                        <v-row class="mt-6" no-gutters>
                                            <v-col v-for="(item, index) in project.footer" :key="item.title" cols="12"
                                                :md="12 / project.footer.length" class="px-2">
                                                <v-card class="service-footer-card h-100 position-relative overflow-hidden animate-fade-in-up-scroll"
                                                    elevation="0"
                                                    :style="{ 'animation-delay': `${(project.features.length + index) * 0.15}s` }">
                                                    <v-card-text class="pa-4">
                                                        <div class="d-flex flex-column align-start">
                                                            <!-- Icon instead of number for project info -->
                                                            <div class="d-flex align-center mb-2">
                                                                <v-avatar size="32" color="primary" variant="tonal" class="mr-3">
                                                                    <v-icon size="18" color="primary">
                                                                        {{ index === 0 ? 'mdi-calendar-check' : 'mdi-certificate-outline' }}
                                                                    </v-icon>
                                                                </v-avatar>
                                                                <div class="text-subtitle-2 font-weight-bold text-on-surface">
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
                                                    <div class="footer-card-accent position-absolute"></div>
                                                </v-card>
                                            </v-col>
                                        </v-row>
                                    </v-col>
                                </v-row>
                            </v-card>
                        </div>
                    </v-tabs-window-item>
                </v-tabs-window>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup>
import { ref, computed } from 'vue';

// Props
const props = defineProps({
    services: {
        type: Array,
        required: true,
        default: () => []
    }
});

// Alias for clarity - we're showing projects
const projects = computed(() => props.services);

// Selected project tab
const selectedProjectTab = ref(projects.value.length > 0 ? projects.value[0].id : null);

// Current project computed property
const currentProject = computed(() => {
    return projects.value.find(p => p.id === selectedProjectTab.value) || { showcase: { title: '', duration: '', mode: '' }, category: '' };
});
</script>

<style scoped>
/* Showcase Banner - Complex gradients that need CSS */
.showcase-banner-wrapper {
    background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
    min-height: 180px;
}

.showcase-banner-bg {
    inset: 0;
    background:
        radial-gradient(circle at 20% 50%, rgba(var(--v-theme-primary), 0.15) 0%, transparent 50%),
        radial-gradient(circle at 80% 50%, rgba(var(--v-theme-primary), 0.1) 0%, transparent 50%);
    z-index: 1;
}

.showcase-banner-grid {
    inset: 0;
    background-image:
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 50px 50px;
    z-index: 1;
}

.showcase-title {
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    animation: slideInFromLeft 0.8s ease-out;
}

@keyframes slideInFromLeft {
    from { opacity: 0; transform: translateX(-50px); }
    to { opacity: 1; transform: translateX(0); }
}

/* Realizace Icon Pulse Animation */
.realizace-icon-avatar {
    box-shadow: 0 4px 12px rgba(var(--v-theme-primary), 0.3);
}

.realizace-icon-pulse {
    inset: -4px;
    background: rgba(var(--v-theme-primary), 0.3);
    animation: pulse 2s ease-in-out infinite;
    z-index: 1;
}

@keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 0.5; }
    50% { transform: scale(1.2); opacity: 0; }
}

/* Service Tabs - Custom styling for Vuetify tabs */
.service-tabs-enhanced :deep(.v-slide-group),
.service-tabs-enhanced :deep(.v-slide-group__container),
.service-tabs-enhanced :deep(.v-slide-group__content) {
    overflow: visible !important;
}

.service-tabs-enhanced :deep(.v-slide-group__content) {
    flex-direction: column;
    gap: 0;
}

.service-tab-enhanced {
    border: 2px solid #e0e0e0;
    min-height: 100px !important;
    justify-content: flex-start !important;
    text-transform: none !important;
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    animation: fadeInUp 0.5s ease-out backwards;
    margin-right: 12px;
}

.service-tab-enhanced:nth-child(1) { animation-delay: 0.1s; }
.service-tab-enhanced:nth-child(2) { animation-delay: 0.2s; }
.service-tab-enhanced:nth-child(3) { animation-delay: 0.3s; }

.service-tab-number {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
    font-size: 18px;
    color: #757575;
    transition: all 0.3s ease;
}

.service-tab-icon {
    transition: all 0.3s ease;
    opacity: 0;
}

.service-tab-icon-active {
    transition: all 0.3s ease;
    opacity: 1;
    animation: bounceRight 0.6s ease-out;
}

@keyframes bounceRight {
    0% { transform: translateX(-10px); opacity: 0; }
    50% { transform: translateX(5px); }
    100% { transform: translateX(0); opacity: 1; }
}

.service-tab-indicator {
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: linear-gradient(180deg, transparent 0%, rgb(var(--v-theme-primary)) 50%, transparent 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
}

.service-tab-enhanced:hover {
    border-color: rgba(var(--v-theme-primary), 0.3);
    transform: translateX(8px);
    box-shadow: -4px 4px 20px rgba(var(--v-theme-primary), 0.1);
}

.service-tab-enhanced:hover .service-tab-number {
    background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.2) 0%, rgba(var(--v-theme-primary), 0.1) 100%);
    color: rgb(var(--v-theme-primary));
}

.service-tab-enhanced:hover .service-tab-icon { opacity: 1; }

.service-tab-active {
    background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.08) 0%, rgba(var(--v-theme-primary), 0.02) 100%);
    border-color: rgb(var(--v-theme-primary)) !important;
    box-shadow: 0 8px 24px rgba(var(--v-theme-primary), 0.15);
}

.service-tab-active .service-tab-number {
    background: linear-gradient(135deg, rgb(var(--v-theme-primary)) 0%, rgba(var(--v-theme-primary), 0.8) 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(var(--v-theme-primary), 0.4);
}

.service-tab-active .service-tab-indicator { opacity: 1; }

.service-tab-active::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(var(--v-theme-primary), 0.05) 0%, transparent 100%);
    z-index: 1;
}

/* Service Main Card */
.service-main-card {
    border: 1px solid rgba(var(--v-theme-primary), 0.1);
}

.service-main-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, rgb(var(--v-theme-primary)) 0%, rgba(var(--v-theme-primary), 0.5) 50%, rgb(var(--v-theme-primary)) 100%);
}

.service-content-enhanced {
    animation: fadeInUp 0.6s ease-out;
}

/* Feature Cards */
.feature-card {
    border: 2px solid transparent;
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    animation: slideInLeft 0.5s ease-out backwards;
}

@keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-30px); }
    to { opacity: 1; transform: translateX(0); }
}

@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

.feature-card:hover {
    border-color: rgba(var(--v-theme-primary), 0.3);
    transform: translateX(8px);
    box-shadow: -4px 4px 20px rgba(var(--v-theme-primary), 0.15);
}

.feature-accent {
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: linear-gradient(180deg, transparent 0%, rgb(var(--v-theme-primary)) 50%, transparent 100%);
    opacity: 0;
    transition: opacity 0.3s ease;
}

.feature-card:hover .feature-accent { opacity: 1; }

.feature-icon-avatar {
    box-shadow: 0 4px 12px rgba(var(--v-theme-primary), 0.25);
    transition: all 0.3s ease;
}

.feature-card:hover .feature-icon-avatar {
    transform: scale(1.1) rotate(5deg);
    box-shadow: 0 6px 20px rgba(var(--v-theme-primary), 0.35);
}

.feature-icon-glow {
    inset: -10px;
    background: radial-gradient(circle, rgba(var(--v-theme-primary), 0.2) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 1;
}

.feature-card:hover .feature-icon-glow { opacity: 1; }

/* Service Image */
.service-image {
    transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.service-main-card:hover .service-image { transform: scale(1.08); }

.service-image-overlay {
    inset: 0;
    background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.15) 0%, transparent 50%, rgba(0, 0, 0, 0.1) 100%);
    opacity: 0.7;
    transition: opacity 0.3s ease;
}

.service-main-card:hover .service-image-overlay { opacity: 0.9; }

.service-image-corner {
    top: 0;
    left: 0;
    width: 80px;
    height: 80px;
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
    transition: all 0.3s ease;
    animation: slideInUp 0.5s ease-out backwards;
}

@keyframes slideInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

.service-footer-card:hover {
    border-color: rgba(var(--v-theme-primary), 0.3);
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.footer-number-badge {
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, rgba(var(--v-theme-primary), 0.1) 0%, rgba(var(--v-theme-primary), 0.05) 100%);
    font-size: 18px;
    border: 2px solid rgba(var(--v-theme-primary), 0.2);
    transition: all 0.3s ease;
}

.service-footer-card:hover .footer-number-badge {
    background: rgb(var(--v-theme-primary));
    transform: rotate(360deg) scale(1.1);
}

.service-footer-card:hover .footer-number-badge span { color: white !important; }

.footer-card-accent {
    bottom: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, rgb(var(--v-theme-primary)) 0%, transparent 100%);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s ease;
}

.service-footer-card:hover .footer-card-accent { transform: scaleX(1); }

/* Mobile Responsiveness */
@media (max-width: 960px) {
    .feature-card:hover { transform: translateY(-4px); }
    .service-image-corner { width: 60px; height: 60px; }
}
</style>