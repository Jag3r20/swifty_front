<template>
    <v-container fluid class="pa-0 ma-0 pt-16">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" class="py-2 px-16 title-card position-relative overflow-hidden">
                    <v-card-title class="text-h5 font-weight-bold">
                        {{ title }}
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup>
defineProps({
    title: {
        type: String,
        required: true
    }
});
</script>

<style scoped>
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
</style>
