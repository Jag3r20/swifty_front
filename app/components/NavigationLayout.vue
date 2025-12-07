<template>
    <!-- MOBILE DRAWER: only created when `isMobile` is true -->
    <v-navigation-drawer v-if="isMobile" v-model="drawer" location="right" temporary :width="320" scrim
        aria-label="mobile navigation">
        <v-container class="pa-6">
            <v-row align="start" justify="end">
                <v-col cols="12" class="d-flex align-center justify-end">
                    <v-btn @click="toggleTheme" variant="text" color="primary" icon>
                        <v-icon>
                            {{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}
                        </v-icon>
                    </v-btn>
                    <v-btn icon variant="text" @click="drawer = false" aria-label="close menu">
                        <v-icon>mdi-close</v-icon>
                    </v-btn>
                </v-col>
                <v-col cols="12" class="d-flex flex-column align-center justify-center pa-0">
                    <v-list density="comfortable" class="d-flex flex-column ga-2 w-100">
                        <v-list-item v-for="item in navigationItems" :key="item.text" link
                            @click="(e) => onNavItemClick(e, item)">
                            <v-list-item-title class="text-center text-h5">{{ item.text }}</v-list-item-title>
                        </v-list-item>
                    </v-list>
                </v-col>
            </v-row>
        </v-container>
    </v-navigation-drawer>

    <!-- APP BAR -->
    <v-app-bar app color="background" elevation="2" class="px-6 py-3" aria-label="main navigation">
        <!-- Logo -->
        <v-img v-if="!isMobile" :src="isDark ? `/logo_dark_mode.png` : `/logo_light_mode.png`" alt="JarasServis" contain
            class="cursor-pointer" @click="handleLogoClick" />
        <v-img v-else src="/logo_ikona.png" alt="JarasServis" class="cursor-pointer pa-0 ma-0" max-width="120"
            @click="handleLogoClick" />

        <v-spacer>
        </v-spacer>

        <!-- Desktop navigation -->
        <div v-if="!isMobile" class="d-flex align-center">
            <v-btn v-for="item in navigationItems" :key="item.text" variant="flat" class="mx-2 menu-button"
                @click="(e) => onNavItemClick(e, item)" :color="isActive(item) ? `primary` : `text`">
                {{ item.text }}
            </v-btn>
            <v-btn @click="toggleTheme" variant="text" color="primary" icon>
                <v-icon>
                    {{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}
                </v-icon>
            </v-btn>
        </div>

        <!-- Mobile menu button -->
        <v-btn v-else icon variant="text" @click="drawer = true" aria-label="open menu">
            <v-icon>mdi-menu</v-icon>
        </v-btn>
    </v-app-bar>

    <!-- MAIN -->
    <v-main min-height="calc(100vh - 64px - 200px)">
        <slot />
    </v-main>

    <v-footer color="surface" height="auto" padless>
        <v-container fluid>
            <v-row>
                <!-- Brand & Description -->
                <v-col cols="12" md="4">
                    <div>
                        <v-img v-if="!isMobile" src="/logo_dark_mode.png"
                            alt="Podlahy Swifty" contain max-width="250" class="cursor-pointer mb-2" @click="handleLogoClick" />
                        <v-img v-else src="/logo_ikona.png" alt="Podlahy Swifty" class="cursor-pointer pa-0 ma-0"
                            max-width="120" @click="handleLogoClick" />
                        <p class="text-body-2">
                            Profesionální pokládka průmyslových podlah s důrazem na rychlost,
                            kvalitu a spolehlivost. Specializujeme se na epoxidové, polyuretanové
                            a průmyslové betonové podlahy.
                        </p>
                    </div>
                    <div>
                        <h4 class="text-subtitle-1 font-weight-bold mt-4">Kontakt</h4>
                        <v-list class="pa-0" bg-color="none" density="compact">
                            <v-list-item class="px-0">
                                <v-list-item-title class="text-body-2">
                                    Telefon:
                                    <a href="tel:+420123456789">+420 123 456 789</a>
                                </v-list-item-title>
                            </v-list-item>
                            <v-list-item class="px-0">
                                <v-list-item-title class="text-body-2">
                                    E-mail:
                                    <a href="mailto:info@swifty.cz">info@podlahy-swifty.cz</a>
                                </v-list-item-title>
                            </v-list-item>
                        </v-list>
                    </div>
                    <div class="mt-4">
                        <h4 class="text-subtitle-1 font-weight-bold">Sledujte nás</h4>
                        <div class="d-flex align-center justify-start ga-2">
                            <v-btn icon size="small" variant="flat" href="https://www.facebook.com/swifty"
                                target="_blank" rel="noopener">
                                <v-icon>mdi-facebook</v-icon>
                            </v-btn>
                            <v-btn icon size="small" variant="flat" href="https://www.instagram.com/swifty"
                                target="_blank" rel="noopener">
                                <v-icon>mdi-instagram</v-icon>
                            </v-btn>
                            <v-btn icon size="small" variant="flat" href="https://www.linkedin.com/company/swifty"
                                target="_blank" rel="noopener">
                                <v-icon>mdi-linkedin</v-icon>
                            </v-btn>
                        </div>
                    </div>
                </v-col>

                <!-- Navigation Links -->
                <v-col cols="12" md="4">
                    <h4 class="text-subtitle-1 font-weight-bold">Navigace</h4>
                    <v-list density="compact" bg-color="none" class="d-flex flex-column ga-2">
                        <v-list-item v-for="item in navigationItems" active-color="primary" :key="item.text"
                            :to="item.to" link>
                            <v-list-item-title class="text-body-2">{{ item.text }}</v-list-item-title>
                        </v-list-item>
                    </v-list>
                </v-col>

                <!-- Services -->
                <v-col cols="12" md="4">
                    <h4 class="text-subtitle-1 font-weight-bold">Naše služby</h4>
                    <v-list bg-color="none" density="compact" class="d-flex flex-column ga-2">
                        <v-list-item v-for="service in services" :key="service?.slug ?? service?.id ?? service"
                            @click="(e) => onNavItemClick(e, service)" link active-color="primary">
                            <v-list-item-title class="text-body-2 text-primary">{{ service?.title ?? service
                                }}</v-list-item-title>
                        </v-list-item>
                    </v-list>
                </v-col>
            </v-row>

            <v-divider class="my-4" />

            <v-row align="center" justify="space-between">
                <v-col cols="auto">
                    <v-btn variant="text" size="small" to="/gdpr">Ochrana osobních údajů</v-btn>
                    <v-btn variant="text" size="small" to="/obchodni-podminky">Obchodní podmínky</v-btn>
                </v-col>

                <v-col cols="auto">
                    <p class="text-body-2">
                        &copy; 2025 Podlahy <span class="text-primary">SWIFTY</span>. Všechna práva vyhrazena.
                    </p>
                </v-col>
            </v-row>
            <v-row align="center" justify="center">
                <v-col cols="auto">
                    <p class="text-center">
                        Web vytvořila
                        <a href="https://sociya.cz" target="_blank" rel="noopener">Sociya</a>
                    </p>
                </v-col>
            </v-row>
        </v-container>
    </v-footer>

</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTheme } from 'vuetify'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

const props = defineProps({
    navigationItems: {
        type: Array,
        default: () => [
            { text: 'Průběh spolupráce', to: '#prubeh-spoluprace' },
            { text: 'Proč my', to: '#proc-my' },
            { text: 'Naše práce', to: '#nase-prace' },
            { text: 'O nás', to: '#o-nas' }
        ]
    },
    lightMode: {
        type: Boolean,
        default: true
    }
})

const activeSection = ref('')


const route = useRoute()
const theme = useTheme()


// UI state
const drawer = ref(false)
const isMobile = ref(false)
let mql = null
let mqListener = null
let scrollTriggers = [] // Store ScrollTrigger instances for cleanup

const services = ref([
    {
        id: 1,
        title: 'Epoxidová Podlaha v Továrně',
        description: 'Realizace odolné epoxidové podlahy v průmyslové továrně pro zvýšení trvanlivosti a snadné údržby.',
        image: '/fotecky/LP.png',
        to: "#nase-prace"
    },
    {
        id: 2,
        title: 'Polyuretanová Podlaha v Skladě',
        description: 'Instalace hladké polyuretanové podlahy ve skladu pro zlepšení bezpečnosti a efektivity práce.',
        image: '/fotecky/PSO.png',
        to: "#nase-prace"
    },
    {
        id: 3,
        title: 'Oprava Podlahy v Obchodním Centru',
        description: 'Rychlá a efektivní oprava poškozené podlahe v rušném obchodním centru s minimálním narušením provozu.',
        image: '/fotecky/SP.png',
        to: "#nase-prace"
    },
    {
        id: 4,
        title: 'Nová Podlaha v Výrobní Hali',
        description: 'Kompletní pokládka nové podlahy v moderní výrobní hale s důrazem na kvalitu a trvanlivost.',
        image: '/fotecky/SP2.png',
        to: "#nase-prace"
    },
]);

// detect mobile only on client
onMounted(async () => {
    gsap.registerPlugin(ScrollTrigger)
    // Wait for DOM to be fully rendered
    await nextTick()

    // Additional delay to ensure slot content is rendered
    setTimeout(() => {
        props.navigationItems.forEach(item => {
            // Remove the # from the selector
            const id = item.to.replace('#', '')
            const element = document.getElementById(id)

            if (!element) {
                console.warn(`Element not found: ${item.to}`)
                return
            }

            const trigger = ScrollTrigger.create({
                trigger: element,
                start: 'top center',
                end: 'bottom center',
                onEnter: () => {
                    activeSection.value = item.to
                },
                onEnterBack: () => {
                    activeSection.value = item.to
                },
                // markers: true // Uncomment for debugging
            })

            scrollTriggers.push(trigger)
        })

        // Set initial active section
        ScrollTrigger.refresh()
    }, 200)
    if (typeof window === 'undefined') return
    mql = window.matchMedia('(max-width: 959.98px)')
    isMobile.value = mql.matches

    if (localStorage.getItem('theme')) {
        theme.global.name.value = localStorage.getItem('theme')
    } else {
        theme.global.name.value = props.lightMode ? 'light' : 'dark'
    }

    mqListener = (e) => {
        isMobile.value = e.matches
        if (!e.matches) drawer.value = false
    }

    if (mql.addEventListener) {
        mql.addEventListener('change', mqListener)
    } else {
        mql.addListener(mqListener)
    }
})

const isActive = (item) => {
    return activeSection.value === item.to
}

onBeforeUnmount(() => {
    if (!mql || !mqListener) return
    if (mql.removeEventListener) {
        mql.removeEventListener('change', mqListener)
    } else {
        mql.removeListener(mqListener)
    }
})

// close drawer on navigation
watch(() => route.path, () => {
    drawer.value = false
})



// Methods
function handleLogoClick() {
    drawer.value = false
    if (route.path === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
        route.push('/')
    }
}

function onNavItemClick(event, item) {
    event.preventDefault()
    drawer.value = false

    const id = item.to.replace('#', '')
    const target = document.getElementById(id)
    if (!target) return console.warn(`No element found for ${item.to}`)

    gsap.registerPlugin(ScrollToPlugin) // make sure it's registered

    gsap.to(window, {
        duration: 0.1,
        ease: "elastic.out",
        scrollTo: {
            y: target.offsetTop - 200// scroll to pixel position minus header
        }
    })
}

const isDark = computed(() => theme.global.name.value === 'dark')
function toggleTheme() {
    theme.global.name.value = isDark.value ? 'light' : 'dark'
    localStorage.setItem('theme', theme.global.name.value)
}
</script>
<style>
a {
    color: rgb(var(--v-theme-primary));
    text-decoration: none;
}

.menu-button {
    transition: background-color 0.3s, color 0.3s;
}
</style>