<template>
    <v-container class="gdpr-page py-12 py-md-16">
        <v-row justify="center">
            <v-col cols="12" md="10" lg="8">
                <!-- Header -->
                <div class="text-center mb-12">
                    <h1 class="text-h3 text-md-h2 font-weight-bold mb-4">
                        Ochrana osobních údajů
                    </h1>
                    <p class="text-body-1 text-medium-emphasis">
                        Aktualizováno: 5. ledna 2025
                    </p>
                </div>

                <!-- Table of Contents -->
                <v-card class="mb-8 pa-6" variant="tonal">
                    <h2 class="text-h6 font-weight-bold mb-4">Obsah</h2>
                    <v-list density="compact" bg-color="transparent">
                        <v-list-item v-for="(section, index) in sections" :key="index" 
                            :href="`#section-${index + 1}`" class="text-primary">
                            {{ index + 1 }}. {{ section.title }}
                        </v-list-item>
                    </v-list>
                </v-card>

                <!-- Section 1 -->
                <section :id="`section-1`" class="mb-10">
                    <h2 class="text-h5 font-weight-bold mb-4">1. Správce osobních údajů</h2>
                    <p class="mb-4">
                        Správcem vašich osobních údajů je:
                    </p>
                    <v-card class="pa-6" variant="outlined">
                        <h3 class="text-h6 font-weight-bold mb-4">Podlahy SWIFTY</h3>
                        <v-list density="compact" bg-color="transparent">
                            <v-list-item>
                                <template #prepend>
                                    <v-icon color="primary">mdi-email</v-icon>
                                </template>
                                <v-list-item-title>
                                    <a href="mailto:info@podlahy-swifty.cz">info@podlahy-swifty.cz</a>
                                </v-list-item-title>
                            </v-list-item>
                            <v-list-item>
                                <template #prepend>
                                    <v-icon color="primary">mdi-phone</v-icon>
                                </template>
                                <v-list-item-title>
                                    <a href="tel:+420123456789">+420 123 456 789</a>
                                </v-list-item-title>
                            </v-list-item>
                        </v-list>
                    </v-card>
                </section>

                <!-- Section 2 -->
                <section :id="`section-2`" class="mb-10">
                    <h2 class="text-h5 font-weight-bold mb-4">2. Rozsah a zdroje údajů</h2>
                    <p class="mb-4">Zpracováváme následující kategorie osobních údajů:</p>
                    <v-list class="mb-4">
                        <v-list-item v-for="item in dataCategories" :key="item">
                            <template #prepend>
                                <v-icon color="primary" size="small">mdi-check-circle</v-icon>
                            </template>
                            <v-list-item-title>{{ item }}</v-list-item-title>
                        </v-list-item>
                    </v-list>
                    <p>
                        Osobní údaje získáváme přímo od vás (formuláře, e-mail, telefon) nebo 
                        automaticky při návštěvě webu (cookies, logy serveru).
                    </p>
                </section>

                <!-- Section 3 -->
                <section :id="`section-3`" class="mb-10">
                    <h2 class="text-h5 font-weight-bold mb-4">3. Účely a právní základy zpracování</h2>
                    <v-table>
                        <thead>
                            <tr>
                                <th>Účel zpracování</th>
                                <th>Právní základ</th>
                                <th>Doba uložení</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="purpose in purposes" :key="purpose.name">
                                <td>{{ purpose.name }}</td>
                                <td>{{ purpose.basis }}</td>
                                <td>{{ purpose.duration }}</td>
                            </tr>
                        </tbody>
                    </v-table>
                </section>

                <!-- Section 4 -->
                <section :id="`section-4`" class="mb-10">
                    <h2 class="text-h5 font-weight-bold mb-4">4. Cookies a podobné technologie</h2>
                    <p class="mb-4">Na našem webu používáme cookies pro:</p>
                    <v-expansion-panels class="mb-4">
                        <v-expansion-panel v-for="cookie in cookieTypes" :key="cookie.title">
                            <v-expansion-panel-title>
                                <v-icon :color="cookie.color" class="mr-3">{{ cookie.icon }}</v-icon>
                                {{ cookie.title }}
                            </v-expansion-panel-title>
                            <v-expansion-panel-text>
                                {{ cookie.description }}
                            </v-expansion-panel-text>
                        </v-expansion-panel>
                    </v-expansion-panels>
                    <p>
                        Při první návštěvě webu můžete nastavit své preference ohledně cookies. 
                        Svůj souhlas můžete kdykoliv odvolat v nastavení prohlížeče.
                    </p>
                </section>

                <!-- Section 5 -->
                <section :id="`section-5`" class="mb-10">
                    <h2 class="text-h5 font-weight-bold mb-4">5. Příjemci a zpracovatelé údajů</h2>
                    <p class="mb-4">Vaše osobní údaje můžeme sdílet s:</p>
                    <v-row>
                        <v-col v-for="recipient in recipients" :key="recipient.title" cols="12" sm="6">
                            <v-card height="100%" variant="outlined">
                                <v-card-text>
                                    <v-icon :color="recipient.color" class="mb-2">{{ recipient.icon }}</v-icon>
                                    <h3 class="text-subtitle-1 font-weight-bold mb-2">{{ recipient.title }}</h3>
                                    <p class="text-body-2">{{ recipient.description }}</p>
                                </v-card-text>
                            </v-card>
                        </v-col>
                    </v-row>
                </section>

                <!-- Section 6 -->
                <section :id="`section-6`" class="mb-10">
                    <h2 class="text-h5 font-weight-bold mb-4">6. Zabezpečení údajů</h2>
                    <p class="mb-4">K ochraně vašich osobních údajů využíváme:</p>
                    <v-row>
                        <v-col v-for="measure in securityMeasures" :key="measure" cols="12" sm="6" md="4">
                            <v-chip color="primary" variant="outlined" class="ma-1">
                                <v-icon start>mdi-shield-check</v-icon>
                                {{ measure }}
                            </v-chip>
                        </v-col>
                    </v-row>
                </section>

                <!-- Section 7 -->
                <section :id="`section-7`" class="mb-10">
                    <h2 class="text-h5 font-weight-bold mb-4">7. Vaše práva</h2>
                    <p class="mb-4">Jako subjekt údajů máte následující práva:</p>
                    <v-list>
                        <v-list-item v-for="right in rights" :key="right.title">
                            <template #prepend>
                                <v-icon color="primary">mdi-account-check</v-icon>
                            </template>
                            <v-list-item-title class="font-weight-bold">{{ right.title }}</v-list-item-title>
                            <v-list-item-subtitle>{{ right.description }}</v-list-item-subtitle>
                        </v-list-item>
                    </v-list>
                    <v-alert type="info" variant="tonal" class="mt-4">
                        Pro uplatnění svých práv nás kontaktujte na 
                        <a href="mailto:info@podlahy-swifty.cz">info@podlahy-swifty.cz</a>. 
                        Vaši žádost vyřídíme bez zbytečného odkladu, nejpozději do 30 dnů.
                    </v-alert>
                </section>

                <!-- Section 8 -->
                <section :id="`section-8`" class="mb-10">
                    <h2 class="text-h5 font-weight-bold mb-4">8. Závěrečná ustanovení</h2>
                    <p class="mb-4">
                        Tyto zásady můžeme příležitostně aktualizovat. O významných změnách vás 
                        budeme informovat prostřednictvím webu nebo e-mailu.
                    </p>
                    <p class="mb-4">
                        Pokud nejste spokojeni s vyřízením vaší žádosti, máte právo podat stížnost u dozorového úřadu:
                    </p>
                    <v-card class="pa-6" variant="outlined">
                        <h3 class="text-h6 font-weight-bold mb-2">Úřad pro ochranu osobních údajů</h3>
                        <p class="mb-1">Pplk. Sochora 27</p>
                        <p class="mb-2">170 00 Praha 7</p>
                        <a href="https://www.uoou.cz" target="_blank" rel="noopener">www.uoou.cz</a>
                    </v-card>
                </section>

                <!-- Contact CTA -->
                <v-card class="pa-8 text-center" color="primary" variant="flat">
                    <h3 class="text-h5 font-weight-bold mb-4">Máte dotazy?</h3>
                    <p class="mb-6">
                        V případě dotazů k ochraně osobních údajů nás neváhejte kontaktovat.
                    </p>
                    <v-btn color="white" variant="flat" size="large" href="#kontakt">
                        <v-icon start>mdi-email</v-icon>
                        Kontaktujte nás
                    </v-btn>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup lang="ts">
useSeoMeta({
    title: 'Ochrana osobních údajů | Podlahy Swifty',
    description: 'Zásady ochrany osobních údajů společnosti Podlahy Swifty v souladu s GDPR.',
})
useHead({
    link: [{ rel: 'canonical', href: 'https://www.podlahyswifty.cz/ochrana-osobnich-udaju' }],
})

const sections = [
    { title: 'Správce osobních údajů' },
    { title: 'Rozsah a zdroje údajů' },
    { title: 'Účely a právní základy zpracování' },
    { title: 'Cookies a podobné technologie' },
    { title: 'Příjemci a zpracovatelé údajů' },
    { title: 'Zabezpečení údajů' },
    { title: 'Vaše práva' },
    { title: 'Závěrečná ustanovení' }
]

const dataCategories = [
    'Identifikační údaje: jméno, příjmení, název firmy',
    'Kontaktní údaje: e-mailová adresa, telefonní číslo',
    'Technické údaje: IP adresa, informace o prohlížeči, cookies',
    'Údaje z formulářů: obsah zpráv zaslaných přes kontaktní formulář',
    'Fakturační údaje: IČO, DIČ, fakturační adresa (u klientů)'
]

const purposes = [
    { name: 'Odpověď na dotazy z formuláře', basis: 'Oprávněný zájem', duration: '1 rok od poslední komunikace' },
    { name: 'Vystavování faktur a účetnictví', basis: 'Zákonná povinnost', duration: '10 let' },
    { name: 'Zasílání newsletteru', basis: 'Souhlas', duration: 'Do odvolání souhlasu' },
    { name: 'Analýza návštěvnosti webu', basis: 'Souhlas (cookies)', duration: 'Dle nastavení cookies' }
]

const cookieTypes = [
    {
        title: 'Nezbytné cookies',
        icon: 'mdi-cog',
        color: 'primary',
        description: 'Zajišťují základní funkce webu a jsou nutné pro jeho správné fungování. Tyto cookies nelze zakázat.'
    },
    {
        title: 'Analytické cookies',
        icon: 'mdi-chart-line',
        color: 'info',
        description: 'Pomáhají nám pochopit, jak návštěvníci používají web. Používáme Google Analytics.'
    },
    {
        title: 'Marketingové cookies',
        icon: 'mdi-bullhorn',
        color: 'warning',
        description: 'Slouží k zobrazování relevantních reklam a měření efektivity marketingových kampaní.'
    }
]

const recipients = [
    {
        title: 'Poskytovatelé hostingu',
        icon: 'mdi-server',
        color: 'primary',
        description: 'Servery pro provoz webu a ukládání dat'
    },
    {
        title: 'Analytické služby',
        icon: 'mdi-google-analytics',
        color: 'info',
        description: 'Google Analytics pro analýzu návštěvnosti'
    },
    {
        title: 'E-mailové služby',
        icon: 'mdi-email-sync',
        color: 'success',
        description: 'Pro zasílání odpovědí a newsletterů'
    },
    {
        title: 'Účetní služby',
        icon: 'mdi-calculator',
        color: 'warning',
        description: 'Účetní a daňoví poradci pro plnění zákonných povinností'
    }
]

const securityMeasures = [
    'Šifrované připojení (HTTPS/SSL)',
    'Omezený přístup k údajům',
    'Pravidelné zálohování',
    'Silná hesla',
    'Aktualizovaný software',
    'Bezpečnostní záplaty'
]

const rights = [
    { title: 'Právo na přístup', description: 'Můžete požádat o informace o zpracování vašich údajů' },
    { title: 'Právo na opravu', description: 'Můžete požádat o opravu nepřesných údajů' },
    { title: 'Právo na výmaz', description: 'Můžete požádat o smazání údajů („právo být zapomenut")' },
    { title: 'Právo na omezení zpracování', description: 'Můžete požádat o omezení zpracování' },
    { title: 'Právo na přenositelnost', description: 'Můžete požádat o předání údajů jinému správci' },
    { title: 'Právo vznést námitku', description: 'Můžete vznést námitku proti zpracování' },
    { title: 'Právo odvolat souhlas', description: 'Kdykoliv můžete odvolat udělený souhlas' }
]
</script>

<style scoped>
.gdpr-page {
    max-width: 1200px;
}

.gdpr-page h2 {
    color: rgb(var(--v-theme-primary));
    margin-top: 2rem;
    scroll-margin-top: 100px;
}

.gdpr-page a {
    color: rgb(var(--v-theme-primary));
    text-decoration: none;
    transition: opacity 0.2s;
}

.gdpr-page a:hover {
    opacity: 0.8;
    text-decoration: underline;
}

.gdpr-page section {
    scroll-margin-top: 100px;
}

.v-table {
    border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
    border-radius: 4px;
}

.v-table th {
    background-color: rgba(var(--v-theme-primary), 0.1);
    font-weight: 600;
}
</style>
