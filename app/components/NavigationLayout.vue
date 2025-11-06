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
                        <v-list-item v-for="item in navigationItems" :key="item.text" :to="item.to" link
                            @click="onNavItemClick">
                            <v-list-item-title class="text-center text-h5">{{ item.text }}</v-list-item-title>
                        </v-list-item>
                    </v-list>
                </v-col>
            </v-row>
        </v-container>
    </v-navigation-drawer>

    <!-- APP BAR -->
    <v-app-bar app color="background" elevation="2" class="d-flex align-center justify-center px-6 py-3"
        aria-label="main navigation">
        <!-- Logo -->
        <v-img src="/js_logo_web.png" alt="JarasServis" max-width="120" contain class="cursor-pointer"
            @click="handleLogoClick" />

        <v-spacer>
        </v-spacer>

        <!-- Desktop navigation -->
        <div v-if="!isMobile" class="d-flex align-center">
            <v-btn v-for="item in navigationItems" :key="item.text" :to="item.to" variant="flat"
                class="mx-2 menu-button" :color="isActive(item) ? `primary` : `text`">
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

    <!-- FOOTER -->
    <v-footer color="surface" height="auto" padless>
        <v-container fluid>
            <v-row>
                <!-- Brand & Description -->
                <v-col cols="12" md="4">
                    <div>
                        <v-img src="/logo.png" alt="JaraS SERVIS logo" width="48" class="mb-4" />
                        <h2 class="text-h6 mb-2 font-weight-bold">JaraS SERVIS, s.r.o.</h2>
                        <p class="text-body-2">
                            Projekční a elektromontážní činnost, elektromontáže, průmyslová automatizace,
                            zabezpečovací systémy, revize, autoservis, pneuservis.
                        </p>
                    </div>
                    <div>
                        <h4 class="text-subtitle-1 font-weight-bold mt-4">Kontakt</h4>
                        <v-list class="pa-0" bg-color="none" density="compact">
                            <v-list-item class="px-0">
                                <v-list-item-title class="text-body-2">
                                    Elektro:
                                    <a href="tel:+420736626342">+420 736 626 342</a>,
                                    <a href="tel:+420736626343">+420 736 626 343</a>
                                </v-list-item-title>
                            </v-list-item>
                            <v-list-item class="px-0">
                                <v-list-item-title class="text-body-2">
                                    Autoservis:
                                    <a href="tel:+420604360167">+420 604 360 167</a>
                                </v-list-item-title>
                            </v-list-item>

                            <v-list-item class="px-0">
                                <v-list-item-title class="text-body-2">
                                    <a href="https://maps.app.goo.gl/bqiS72cYUBPVn1As7" target="_blank" rel="noopener">
                                        Kaštanová 637, 617 00 Brno-jih, Česká republika
                                    </a>
                                </v-list-item-title>
                            </v-list-item>
                        </v-list>
                    </div>
                    <div class="mt-4">
                        <v-row>
                            <v-col cols="12" md="6"">
                                <h4 class=" text-subtitle-1 font-weight-bold">Sledujte nás</h4>
                                <div class="d-flex align-center justify-start">
                                    <v-btn icon size="small" variant="flat" href="https://www.facebook.com"
                                        target="_blank" rel="noopener">
                                        <v-icon>mdi-facebook</v-icon>
                                    </v-btn>
                                    <v-btn icon size="small" variant="flat" href="https://www.instagram.com"
                                        target="_blank" rel="noopener">
                                        <v-icon>mdi-instagram</v-icon>
                                    </v-btn>
                                    <v-btn icon size="small" variant="flat" href="https://www.linkedin.com"
                                        target="_blank" rel="noopener">
                                        <v-icon>mdi-linkedin</v-icon>
                                    </v-btn>
                                </div>
                            </v-col>
                            <v-col cols="12" md="6">
                                <h5 class="text-subtitle-1 font-weight-bold">Certifikace</h5>
                                <v-img src="/Bronzovy_MP_Jablotron_w150.png" alt="Bronzový partner Jablotron"
                                    class="ml-2" width="64" />
                            </v-col>
                        </v-row>
                    </div>
                </v-col>

                <!-- Navigation Links -->
                <v-col cols="12" md="4">
                    <h4 class="text-subtitle-1 font-weight-bold">Odkazy</h4>
                    <v-list density="compact" bg-color="none" class="d-flex flex-column ga-2">
                        <v-list-item v-for="item in navigationItems" active-color="primary" :key="item.text"
                            :to="item.to" link>
                            <v-list-item-title class="text-body-2">{{ item.text }}</v-list-item-title>
                        </v-list-item>
                    </v-list>
                </v-col>

                <!-- Services -->
                <v-col cols="12" md="4">
                    <h4>Služby</h4>
                    <v-list bg-color="none">
                        <v-list-item v-for="service in services" :key="service?.slug ?? service?.id ?? service"
                            :to="service?.slug ? `/sluzby/${service.slug}` : '#'" link class="d-flex flex-column ga-2">
                            <v-list-item-title class="text-body-2 pl-2">{{ service?.title ?? service
                                }}</v-list-item-title>
                        </v-list-item>
                    </v-list>
                </v-col>
            </v-row>

            <v-divider class="my-4" />

            <v-row align="center" justify="space-between">
                <v-col cols="auto">
                    <v-btn variant="text" size="small" to="/privacy-policy">Zásady ochrany osobních
                        údajů</v-btn>
                </v-col>

                <v-col cols="auto">
                    <p>
                        Web vytvořila
                        <a href="https://sociya.cz" target="_blank" rel="noopener">Sociya</a>
                        &copy; 2025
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

const props = defineProps({
    navigationItems: {
        type: Array,
        default: () => [
            { text: 'Průběh spolupráce', to: '#prubeh-spoluprace'},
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

    if(localStorage.getItem('theme')) {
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

// services: support Nuxt `useFetch` if present, otherwise empty
const services = ref([])
if (typeof useFetch !== 'undefined') {
    try {
        const { data } = useFetch('/api/sluzby')
        // `data` is a ref; assign to services so template can read
        services.value = data.value ?? []
        // if data updates later, keep services in sync
        watch(data, (v) => { services.value = v ?? [] })
    } catch (e) {
        services.value = []
    }
}

// Methods
function handleLogoClick() {
    drawer.value = false
    if (route.path === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
        route.push('/')
    }
}

function onNavItemClick() {
    drawer.value = false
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