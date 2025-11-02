<template>
    <v-container>
        <!-- Section 1: Fullscreen Background Image with Title and Subtitle -->
        <v-container fluid class="pa-0"; style="background-image: url('/fotecky/rez.png'); background-size: cover; background-position: center; color: white; text-align: center; padding: 30px 0; width: 100vw; height: 70vh; margin: 0;">
            <h1>Podlahy Swifty</h1>
            <h2>Podlaha, která vydrží. realizace, která nezastaví váš provoz.</h2>
        </v-container>

        <!-- Section 2: Content Section -->
        <v-container class="py-50" style="position: relative; max-width: 100%; width: 100vw; margin: 0; padding: 10%;">
            <div style="position: absolute; top: 20px; left: 0; background-color: orange; padding: 10px 20px; color: white; font-weight: bold; font-size: 1.5rem;">
                O nás
            </div>
            <v-row>
                <v-col cols="12" md="4" class="text-center">
                    <v-avatar size="200" class="mb-4" style="box-shadow: 10px 10px 0 orange;">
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
                <v-btn color="orange" rounded style="font-size: 1.5rem; padding: 20px 40px; line-height: 1.2; text-transform: uppercase; display: inline-block; text-align: center; min-width: 350px; white-space: normal;">
                    Začít<br>Spolupráci
                </v-btn>
            </v-row>
        </v-container>

        <!-- Section 3: Proč-My Section -->
        <v-container class="py-50" style="max-width: 100%; width: 100vw; margin: 0; padding: 10%; position: relative;">
            <!-- Title in the top-left corner -->
            <div style="position: absolute; top: 20px; left: 0; background-color: orange; padding: 10px 20px; color: white; font-weight: bold; font-size: 1.5rem;">
                Proč My
            </div>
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
                            <v-card outlined style="box-shadow: 0px 4px 10px rgba(255, 165, 0, 0.8); border: 1px solid orange;">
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