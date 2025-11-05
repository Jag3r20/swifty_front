<template>
    <v-container fluid class="pa-0">
        <!-- Section 1: Fullscreen Background Image with Title and Subtitle -->
        <v-container fluid class="pa-0" style="background-image: url('/fotecky/rez.png'); background-size: cover; background-position: center; width: 100vw; height: 70vh; margin: 0; margin-top: -48px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding-left: 10%; position: relative; z-index: 1;">
            <h1 style="text-align: left; padding-left: 40px; color: white; font-size: 4rem; font-weight: bold;">Podlahy <span style="color: orange;">Swifty</span></h1>
            <h2 style="text-align: left; padding-left: 40px; color: white; font-size: 2.5rem; font-weight: 600;">Podlaha, která <span style="color: orange;">vydrží</span>. realizace, která <br> <span style="color: orange;">nezastaví</span> váš provoz.</h2>
            
            <!-- Circular image in bottom right -->
            <v-avatar size="700" style="position: absolute; bottom: -110px; right: -110px; z-index: 1;">
                <v-img src="/fotecky/chleb.png" alt="Hero Circle"></v-img>
            </v-avatar>
        </v-container>

        <!-- Section 2: Content Section -->
        <v-container class="pa-0" style="position: relative; max-width: 100%; width: 100vw; margin: 0; z-index: 2; background-color: white;">
            <div style="position: absolute; top: 20px; left: 0; background-color: #FF7E47; padding: 15px 30px; color: white; font-weight: bold; font-size: 2.5rem;">
                Průběh-spolupráce
            </div>
            <div style="padding: 250px 10% 100px 10%;">
                <v-row>
                    <v-col cols="12" md="4" class="text-center">
                        <v-avatar size="300" class="mb-4" style="box-shadow: 10px 10px 0 #FF7E47;">
                            <v-img src="/fotecky/chleb.png" alt="Circle 1"></v-img>
                        </v-avatar>
                        <h3>Domluva</h3>
                        <p>Společně doladíme detaily a očekávání</p>
                    </v-col>
                    <v-col cols="12" md="4" class="text-center">
                        <v-avatar size="300" class="mb-4" style="box-shadow: 10px 10px 0 #FF7E47;">
                            <v-img src="/fotecky/miku.png" alt="Circle 2"></v-img>
                        </v-avatar>
                        <h3>Provedení</h3>
                        <p>Postaráme se o kvalitní realizaci podle dohody</p>
                    </v-col>
                    <v-col cols="12" md="4" class="text-center">
                        <v-avatar size="300" class="mb-4" style="box-shadow: 10px 10px 0 #FF7E47;">
                            <v-img src="/fotecky/vombat.png" alt="Circle 3"></v-img>
                        </v-avatar>
                        <h3>Předání</h3>
                        <p>Hotový výsledek odevzdáme včas a připravený k použití</p>
                    </v-col>
                </v-row>
                <v-row justify="center" class="mt-6">
                    <v-btn color="primary" rounded style="font-size: 1.5rem; padding: 25px 40px; line-height: 1.4; text-transform: uppercase; display: flex; align-items: center; justify-content: center; text-align: center; min-width: 350px; min-height: 80px; white-space: normal;">
                        Začít<br>Spolupráci
                    </v-btn>
                </v-row>
            </div>
        </v-container>

        <!-- Section 3: Proč-My Section -->
        <v-container class="pa-0" style="max-width: 100%; width: 100vw; margin: 0; position: relative;">
            <!-- Title in the top-left corner -->
            <div style="position: absolute; top: 20px; left: 20px; background-color: #FF7E47; padding: 10px 20px; color: white; font-weight: bold; font-size: 1.5rem;">
                Proč My
            </div>
            <div style="padding: 80px 10% 60px 10%;">
                <v-row>
                    <!-- Left Side: Titles -->
                    <v-col cols="12" md="6">
                        <h4 style="color: #FF7E47;">Smaller Title</h4>
                        <h2 style="font-size: 2.5rem; font-weight: bold;">Larger Title</h2>
                    </v-col>

                    <!-- Right Side: Info Cards -->
                    <v-col cols="12" md="6">
                        <v-row>
                            <v-col cols="12" md="6" v-for="card in infoCards" :key="card.title">
                                <v-card outlined style="box-shadow: 0px 4px 10px rgba(255, 126, 71, 0.8); border: 1px solid #FF7E47;">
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
            </div>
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