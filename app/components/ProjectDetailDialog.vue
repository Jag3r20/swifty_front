<template>
    <v-dialog
        :model-value="modelValue"
        max-width="720"
        scrollable
        @update:model-value="$emit('update:modelValue', $event)"
    >
        <v-card v-if="project" class="project-detail-dialog bg-background">
            <!-- Image -->
            <div class="project-detail-dialog-media position-relative overflow-hidden">
                <v-img
                    :src="project.image"
                    :alt="project.title"
                    cover
                    height="280"
                    class="project-detail-dialog-image"
                />
                <v-chip
                    size="small"
                    color="primary"
                    variant="flat"
                    class="project-detail-dialog-category position-absolute font-weight-bold"
                >
                    {{ project.category }}
                </v-chip>
                <v-chip
                    size="small"
                    color="surface"
                    variant="flat"
                    class="project-detail-dialog-duration position-absolute font-weight-bold"
                >
                    <v-icon start size="14">mdi-clock-fast</v-icon>
                    {{ project.showcase.duration }}
                </v-chip>
                <v-btn
                    icon="mdi-close"
                    size="small"
                    variant="flat"
                    color="surface"
                    class="project-detail-dialog-close position-absolute"
                    @click="$emit('update:modelValue', false)"
                />
            </div>

            <!-- Content -->
            <v-card-text class="pa-6">
                <h2 class="text-h5 font-weight-bold mb-1">{{ project.title }}</h2>
                <div class="text-caption text-primary font-weight-bold text-uppercase mb-4">
                    {{ project.showcase.mode }}
                </div>

                <p class="text-body-2 text-medium-emphasis mb-6">{{ project.description }}</p>

                <v-divider class="mb-5" />

                <!-- Features -->
                <div class="d-flex flex-column ga-4">
                    <div
                        v-for="feature in project.features"
                        :key="feature.title"
                        class="project-detail-dialog-feature d-flex align-start ga-3"
                    >
                        <v-avatar size="32" color="primary" variant="tonal" class="flex-shrink-0">
                            <v-icon size="16">{{ feature.icon }}</v-icon>
                        </v-avatar>
                        <div>
                            <div class="text-body-2 font-weight-bold">{{ feature.title }}</div>
                            <div class="text-caption text-medium-emphasis">{{ feature.description }}</div>
                        </div>
                    </div>
                </div>
            </v-card-text>

            <!-- Footer -->
            <v-divider />
            <v-card-actions class="project-detail-dialog-footer pa-5">
                <div
                    v-for="item in project.footer"
                    :key="item.title"
                    class="project-detail-dialog-footer-item"
                >
                    <div class="text-caption text-medium-emphasis">{{ item.title }}</div>
                    <div class="text-body-2 font-weight-bold">{{ item.description }}</div>
                </div>
                <v-spacer />
                <v-btn
                    variant="tonal"
                    color="primary"
                    @click="$emit('update:modelValue', false)"
                >
                    Zavřít
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{
    modelValue: boolean
    project: Project | null
}>()

defineEmits<{
    'update:modelValue': [value: boolean]
}>()
</script>
