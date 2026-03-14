<template>
    <v-footer color="surface" height="auto">
        <v-container fluid>
            <v-row>
                <!-- Brand & FAQ -->
                <v-col cols="12" md="6">
                    <v-img v-if="!isMobile" src="/logo_dark_mode.webp" alt="Podlahy Swifty" contain max-width="250"
                        class="cursor-pointer mb-4" @click="handleLogoClick" />
                    <v-img v-else src="/logo_ikona.webp" alt="Podlahy Swifty" class="cursor-pointer mb-4"
                        max-width="120" @click="handleLogoClick" />

                    <p class="text-body-2">
                        Profesionální pokládka průmyslových podlah s důrazem na rychlost, kvalitu a spolehlivost.
                        Specializujeme se na epoxidové, polyuretanové a průmyslové betonové podlahy.
                    </p>

                    <div class="mt-4">
                        <h4 class="text-subtitle-1 font-weight-bold">Sledujte nás</h4>
                        <div class="d-flex align-center justify-start ga-2 mt-2">
                            <v-btn icon size="small" variant="flat" href="https://www.facebook.com/profile.php?id=61584727235896#"
                                target="_blank" rel="noopener" aria-label="Facebook">
                                <v-icon>mdi-facebook</v-icon>
                            </v-btn>
                            <v-btn icon size="small" variant="flat" href="https://www.instagram.com/podlahyswifty/"
                                target="_blank" rel="noopener" aria-label="Instagram">
                                <v-icon>mdi-instagram</v-icon>
                            </v-btn>
                            <v-btn icon size="small" variant="flat" href="https://www.linkedin.com/company/podlahy-swifty/"
                                target="_blank" rel="noopener" aria-label="LinkedIn">
                                <v-icon>mdi-linkedin</v-icon>
                            </v-btn>
                        </div>
                    </div>

                    <!-- Quick FAQ -->
                    <div class="mt-6">
                        <h4 class="text-subtitle-1 font-weight-bold mb-3">
                            <v-icon color="primary" size="small" class="mr-1">mdi-frequently-asked-questions</v-icon>
                            Časté dotazy
                        </h4>
                        <v-expansion-panels variant="accordion" class="footer-faq">
                            <v-expansion-panel v-for="faq in faqs" :key="faq.question">
                                <v-expansion-panel-title class="text-body-2 py-2">
                                    {{ faq.question }}
                                </v-expansion-panel-title>
                                <v-expansion-panel-text class="text-body-2">
                                    {{ faq.answer }}
                                </v-expansion-panel-text>
                            </v-expansion-panel>
                        </v-expansion-panels>
                    </div>
                </v-col>

                <!-- Quick Links -->
                <v-col cols="12" sm="6" md="3">
                    <div class="footer-section">
                        <h3 class="text-h6 font-weight-bold mb-4">
                            <v-icon color="primary" class="mr-2" size="small">mdi-navigation</v-icon>
                            Rychlá navigace
                        </h3>
                        <div class="footer-links">
                            <a v-for="item in navigationItems" :key="item.text"
                                @click="(e) => onNavItemClick(e, item)" class="footer-link d-flex align-center mb-2"
                                href="#">
                                <v-icon size="x-small" class="mr-2 link-icon">mdi-chevron-right</v-icon>
                                {{ item.text }}
                            </a>
                        </div>
                    </div>
                </v-col>

                <!-- Contact -->
                <v-col cols="12" sm="6" md="3">
                    <div class="footer-section">
                        <h3 class="text-h6 font-weight-bold mb-4">
                            <v-icon color="primary" class="mr-2" size="small">mdi-phone</v-icon>
                            Kontakt
                        </h3>
                        <div class="footer-links">
                            <a href="tel:+420771177739" class="footer-link d-flex align-center mb-2">
                                <v-icon size="x-small" class="mr-2 link-icon">mdi-phone</v-icon>
                                +420 771 177 739
                            </a>
                            <a href="mailto:info@podlahyswifty.cz" class="footer-link d-flex align-center mb-2">
                                <v-icon size="x-small" class="mr-2 link-icon">mdi-email</v-icon>
                                info@podlahyswifty.cz
                            </a>
                        </div>
                    </div>
                </v-col>
            </v-row>

            <v-divider class="my-4" />

            <v-row align="center" justify="space-between">
                <v-col cols="auto" class="d-flex align-center flex-wrap ga-1">
                    <v-btn variant="text" size="small" to="/ochrana-osobnich-udaju">Ochrana osobních údajů</v-btn>
                    <v-btn variant="text" size="small" @click="openCookieSettings">
                        <v-icon start size="small">mdi-cookie-cog</v-icon>
                        Nastavení cookies
                    </v-btn>
                </v-col>
                <v-col cols="auto">
                    <p class="text-body-2">
                        &copy; 2026 Podlahy <span class="text-primary">SWIFTY</span>. Všechna práva vyhrazena.
                    </p>
                </v-col>
            </v-row>
            <v-row align="center" justify="center">
                <v-col cols="auto">
                    <p class="text-center">
                        Web vytvořila <a href="https://sociya.cz" target="_blank" rel="noopener">Sociya</a>
                    </p>
                </v-col>
            </v-row>
        </v-container>
    </v-footer>
</template>

<script setup lang="ts">
defineProps<{ isMobile: boolean }>()

const { navigationItems, handleLogoClick, onNavItemClick } = useNavigation()
const { resetConsent } = useAnalytics()

function openCookieSettings() {
    resetConsent()
}

const faqs = [
    {
        question: 'Jak dlouho trvá realizace?',
        answer: 'Menší plochy zvládneme za 24–48 hodin. U větších projektů pracujeme etapově, aby váš provoz nebyl omezen.',
    },
    {
        question: 'Jakou záruku poskytujete?',
        answer: 'Na naše podlahy poskytujeme záruku na celistvost povrchu a materiálové vady. Konkrétní podmínky záruky řešíme individuálně ke každé zakázce.',
    },
    {
        question: 'Jaké materiály používáte?',
        answer: 'Specializujeme se na epoxidové, polyuretanové a MMA podlahy. Všechny materiály jsou od renomovaných výrobců s certifikací pro průmyslové použití.',
    },
]
</script>
