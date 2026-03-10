<template>
    <v-container fluid class="projects-section px-4 px-md-8 pb-16">
        <v-row>
            <v-col
                v-for="project in projects"
                :key="project.id"
                cols="12"
                sm="6"
                lg="4"
                class="project-card-col"
            >
                <v-card
                    class="project-card h-100 bg-background"
                    elevation="0"
                    @click="selectedProject = project; dialogOpen = true"
                >
                    <!-- Image with overlay chips -->
                    <div class="project-card-media position-relative overflow-hidden">
                        <v-img
                            :src="project.image"
                            :alt="project.title"
                            cover
                            height="220"
                            class="project-card-image"
                        />
                        <v-chip
                            size="small"
                            color="primary"
                            variant="flat"
                            class="project-card-category position-absolute font-weight-bold"
                        >
                            {{ project.category }}
                        </v-chip>
                        <v-chip
                            size="small"
                            color="surface"
                            variant="flat"
                            class="project-card-duration position-absolute font-weight-bold"
                        >
                            <v-icon start size="14">mdi-clock-fast</v-icon>
                            {{ project.showcase.duration }}
                        </v-chip>
                    </div>

                    <!-- Content -->
                    <v-card-text class="pa-5">
                        <h3 class="text-h6 font-weight-bold mb-1">
                            {{ project.title }}
                        </h3>
                        <div class="text-caption text-primary font-weight-bold text-uppercase mb-4">
                            {{ project.showcase.mode }}
                        </div>

                        <!-- Compact features -->
                        <div class="d-flex flex-column ga-3">
                            <div
                                v-for="feature in project.features"
                                :key="feature.title"
                                class="project-card-feature d-flex align-start ga-3"
                            >
                                <v-avatar
                                    size="28"
                                    color="primary"
                                    variant="tonal"
                                    class="flex-shrink-0"
                                >
                                    <v-icon size="14">{{ feature.icon }}</v-icon>
                                </v-avatar>
                                <div>
                                    <div class="text-body-2 font-weight-bold">
                                        {{ feature.title }}
                                    </div>
                                    <div class="text-caption text-grey-darken-1">
                                        {{ feature.description }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </v-card-text>

                    <!-- Footer -->
                    <v-divider />
                    <v-card-actions class="project-card-footer pa-4">
                        <div
                            v-for="item in project.footer"
                            :key="item.title"
                            class="project-card-footer-item"
                        >
                            <div class="text-caption text-grey-darken-1">
                                {{ item.title }}
                            </div>
                            <div class="text-body-2 font-weight-bold">
                                {{ item.description }}
                            </div>
                        </div>
                    </v-card-actions>
                </v-card>
            </v-col>
        </v-row>
    </v-container>

    <ProjectDetailDialog v-model="dialogOpen" :project="selectedProject" />
</template>

<script setup lang="ts">
import type { Project } from '~/data/projects'
import { useGsapAnimation } from '~/composables/useGsapAnimation'

const props = defineProps<{ services: Project[] }>()

const projects = computed(() => props.services)

const selectedProject = ref<Project | null>(null)
const dialogOpen = ref(false)

const { staggerUp } = useGsapAnimation()

onMounted(() => {
    staggerUp('.project-card-col')
})
</script>