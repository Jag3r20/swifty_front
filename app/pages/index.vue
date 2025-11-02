<template>
    <!-- Section 1: Fullscreen Background Image with Title and Subtitle -->
    <v-container fluid class="pa-0 ma-0">
        <v-parallax src="/fotecky/rez.png">
            <v-row class="d-flex flex-row align-center justify-center h-100 pa-4">
                <v-col>
                    <v-card class="text-center">
                        <h1>Podlahy Swifty</h1>
                        <h2>Podlaha, která vydrží. realizace, která nezastaví váš provoz.</h2>
                    </v-card>
                </v-col>
                <v-col>
                    
                </v-col>
            </v-row>
        </v-parallax>
    </v-container>

    <!-- Takhle pužívat -->
    <v-container fluid class="pa-0 ma-0">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" elevation="0" rounded="0" >
                    <v-card-title>
                        <span>O nás</span>
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>

    <!-- Section 2: Content Section -->
    <v-container class="py-50">
        <v-row>

            <!-- Takle změnit, používej proměné bareb které jsou už nadefinované viz dokumentace ten drop shadow nejde udělat jinak tak jsem udělal class zkusim pohledat jestli jde jinak -->
            <v-col cols="12" md="4" class="text-center">
                <v-avatar size="200" class="mb-4 avatar-shadow" color="primary">
                    <v-img src="/fotecky/chleb.png" alt="Circle 1"></v-img>
                </v-avatar>
                <h3>Domluva</h3>
                <p>Společně doladíme detaily a očekávání</p>
            </v-col>



            <v-col cols="12" md="4" class="text-center">
                <v-avatar size="200" class="mb-4" style="box-shadow: 10px 10px 0 orange;">
                    <v-img src="/fotecky/miku.png" alt="Circle 2"></v-img>
                </v-avatar>
                <h3>Provedení</h3>
                <p>Postaráme se o kvalitní realizaci podle dohody</p>
            </v-col>
            <v-col cols="12" md="4" class="text-center">
                <v-avatar size="200" class="mb-4" style="box-shadow: 10px 10px 0 orange;">
                    <v-img src="/fotecky/vombat.png" alt="Circle 3"></v-img>
                </v-avatar>
                <h3>Předání</h3>
                <p>Hotový výsledek odevzdáme včas a připravený k použití</p>
            </v-col>
        </v-row>

        <v-row justify="center" class="mt-6">
            <v-btn color="primary" rounded>
                Začít<br>Spolupráci
            </v-btn>
        </v-row>
    </v-container>

    <!-- Section 3: Proč-My Section -->
    <v-container fluid class="pa-0 ma-0">
        <v-row>
            <v-col class="d-flex flex-row align-start justify-start">
                <v-card variant="flat" color="primary" elevation="0" rounded="0" >
                    <v-card-title>
                        <span>Proč my</span>
                    </v-card-title>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
    <v-container>
        <v-row>
            <!-- Left Side: Titles -->
            <v-col cols="12" md="6">
                <h4 style="color: orange;">Smaller Title</h4>
                <h2 style="font-size: 2.5rem; font-weight: bold;">Larger Title</h2>
            </v-col>

            <!-- Right Side: Info Cards -->
            <v-col cols="12" md="6">
                <v-row>
                    <v-col cols="12" md="6" v-for="card in infoCards" :key="card.title">
                        <v-card variant="outlined" color="primary">
                            <v-card-title>
                                <v-icon>{{ card.icon }}</v-icon>
                                <span style="margin-left: 10px;">{{ card.title }}</span>
                            </v-card-title>
                            <v-card-text>
                                {{ card.content }}
                            </v-card-text>
                        </v-card>
                    </v-col>
                </v-row>
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
export default {
    data() {
        return {
            infoCards: [
                { title: 'Card 1', icon: 'mdi-star', content: 'Content for card 1.' },
                { title: 'Card 2', icon: 'mdi-heart', content: 'Content for card 2.' },
                { title: 'Card 3', icon: 'mdi-check', content: 'Content for card 3.' },
                { title: 'Card 4', icon: 'mdi-alert', content: 'Content for card 4.' },
            ],
        };
    },
};
</script>
<style scoped>
.avatar-shadow {
  box-shadow: 10px 10px 0 rgb(var(--v-theme-primary));
}
</style>