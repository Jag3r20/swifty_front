<template>
    <div>
        <SectionTitle title="Kontakt" />
        
        <v-container fluid class="pb-16 px-8" id="kontakt">
            <v-row class="align-stretch">
                <!-- Left Side: Title, Text, and Info Boxes -->
                <v-col cols="12" lg="7">
                    <h2 class="text-h2 font-weight-bold mb-4">Kontaktujte Nás</h2>
                    <p class="text-body-1 mb-8 text-grey-darken-1">
                        Jsme připraveni odpovědět na všechny vaše dotazy, vysvětlit postup a navrhnout nejlepší řešení
                        přesně pro váš provoz. Stačí nás kontaktovat — ozveme se vám co nejdříve a domluvíme si další
                        kroky. Rychlá domluva, férový přístup, jasná nabídka.
                    </p>

                    <!-- Process Info Card -->
                    <v-card color="primary" flat class="pa-5 mb-4 contact-info-card position-relative overflow-hidden elevation-4">
                        <div class="contact-card-decoration"></div>
                        <div class="d-flex align-center mb-4">
                            <h3 class="text-h4 font-weight-bold text-on-primary text-uppercase mb-0">
                                Co se stane po odeslání?
                            </h3>
                        </div>
                        
                        <div v-for="step in processSteps" :key="step.title" class="d-flex align-start mb-3 contact-step">
                            <v-avatar size="32" color="black" class="mr-3 flex-shrink-0">
                                <v-icon size="18" color="primary">{{ step.icon }}</v-icon>
                            </v-avatar>
                            <div class="flex-grow-1">
                                <div class="text-body-2 font-weight-bold text-on-primary mb-1">{{ step.title }}</div>
                                <div class="text-body-2 text-on-primary opacity-90">{{ step.description }}</div>
                            </div>
                        </div>
                    </v-card>

                    <!-- Standard Info Card -->
                    <v-card color="surface" flat class="pa-5 standard-card position-relative overflow-hidden elevation-2">
                        <div class="standard-card-accent"></div>
                        <v-row>
                            <v-col>
                                <div class="d-flex align-center mb-4">
                                    <h3 class="text-h4 font-weight-bold text-uppercase mb-0">STANDARD SWIFTY</h3>
                                </div>
                            </v-col>
                        </v-row>
                        
                        <v-row no-gutters class="align-stretch">
                            <v-col v-for="feature in standardFeatures" :key="feature.title" class="d-flex align-start mb-3">
                                <v-icon color="primary" size="20" class="mr-3 mt-1">{{ feature.icon }}</v-icon>
                                <div>
                                    <div class="text-body-2 font-weight-bold">{{ feature.title }}</div>
                                    <div class="text-caption text-grey">{{ feature.description }}</div>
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
                                <v-col v-for="field in formFields" :key="field.model" :cols="field.cols || 6">
                                    <span class="text-primary text-body-2 font-weight-medium">{{ field.label }}</span>
                                    <v-text-field v-model="contactFormData[field.model]" :placeholder="field.placeholder"
                                        variant="solo-filled" density="compact" bg-color="grey-darken-3" hide-details flat>
                                        <template v-slot:prepend-inner>
                                            <v-icon size="small" color="grey">{{ field.icon }}</v-icon>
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
    </div>
</template>

<script setup>
import { ref } from 'vue';

const contactFormData = ref({
    name: '',
    company: '',
    phone: '',
    email: '',
    message: ''
});

const processSteps = ref([
    {
        title: 'Posouzení poptávky',
        description: 'Technik posoudí vaši poptávku a dostupnost termínů.',
        icon: 'mdi-magnify'
    },
    {
        title: 'Upřesnění detailů',
        description: 'Pokud je potřeba, zavoláme vám pro upřesnění detailů.',
        icon: 'mdi-phone-outline'
    },
    {
        title: 'Nezávazná kalkulace',
        description: 'Zašleme vám nezávaznou kalkulaci na email.',
        icon: 'mdi-email-check-outline'
    }
]);

const standardFeatures = ref([
    {
        title: '100% Kvalita',
        description: 'Bez kompromisů na materiálu',
        icon: 'mdi-check-decagram'
    },
    {
        title: '0% Prostoje',
        description: 'Realizace za plného provozu',
        icon: 'mdi-clock-fast'
    },
    {
        title: '5 let Záruka',
        description: 'Záruka na práci i materiál',
        icon: 'mdi-shield-check'
    }
]);

const formFields = ref([
    {
        model: 'name',
        label: 'Jméno a příjmení',
        placeholder: 'Jan Novák',
        icon: 'mdi-account',
        cols: 6
    },
    {
        model: 'company',
        label: 'Název firmy',
        placeholder: 'Firma s.r.o.',
        icon: 'mdi-domain',
        cols: 6
    },
    {
        model: 'phone',
        label: 'Telefon',
        placeholder: '+420 123 456 789',
        icon: 'mdi-phone',
        cols: 6
    },
    {
        model: 'email',
        label: 'Email',
        placeholder: 'jan@firma.cz',
        icon: 'mdi-email',
        cols: 6
    }
]);
</script>

<style scoped>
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

@media (max-width: 959px) {

    .contact-info-card,
    .standard-card {
        margin-bottom: 16px;
    }
}
</style>
