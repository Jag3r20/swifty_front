<template>
    <!-- MOBILE DRAWER: only created when `isMobile` is true -->
    <v-navigation-drawer v-if="isMobile" v-model="drawer" location="right" temporary :width="280" scrim
        class="mobile-drawer" aria-label="mobile navigation">
        <v-container class="pa-0 d-flex flex-column" style="height: 100%;">
            <!-- Header with close and theme toggle -->
            <div class="drawer-header pa-4 d-flex align-center justify-space-between">
                <h3 class="text-h6 text-text font-weight-bold">Menu</h3>
                <div class="d-flex align-center ga-1">
                    <v-btn @click="toggleTheme" variant="text" color="primary" icon size="small" 
                        :aria-label="isDark ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'">
                        <v-icon size="20">
                            {{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}
                        </v-icon>
                    </v-btn>
                    <v-btn icon variant="text" color="text" @click="drawer = false" aria-label="zavřít menu" size="small">
                        <v-icon size="20">mdi-close</v-icon>
                    </v-btn>
                </div>
            </div>
            
            <v-divider></v-divider>

            <!-- Navigation Items -->
            <div class="flex-grow-1 overflow-y-auto">
                <v-list density="comfortable" class="py-2">
                    <v-list-item 
                        v-for="(item, index) in navigationItems" 
                        :key="item.text" 
                        link
                        :class="['mobile-menu-item', { 'active': isActive(item) }]"
                        @click="(e) => onNavItemClick(e, item)"
                        :style="{ transitionDelay: `${index * 50}ms` }">
                        <template v-slot:prepend>
                            <v-icon 
                                :color="isActive(item) ? 'primary' : 'text'" 
                                size="20"
                                class="mr-3">
                                {{ getMenuIcon(index) }}
                            </v-icon>
                        </template>
                        <v-list-item-title 
                            :class="['text-subtitle-1', isActive(item) ? 'text-primary font-weight-bold' : 'text-text']">
                            {{ item.text }}
                        </v-list-item-title>
                        <template v-slot:append v-if="isActive(item)">
                            <v-icon color="primary" size="20">mdi-chevron-right</v-icon>
                        </template>
                    </v-list-item>
                </v-list>
            </div>

            <!-- Footer with social links -->
            <div class="drawer-footer pa-4">
                <p class="text-caption text-center mb-2 text-medium-emphasis">Sledujte nás</p>
                <div class="d-flex align-center justify-center ga-2">
                    <v-btn icon size="x-small" variant="flat" color="primary" href="https://www.facebook.com/swifty"
                        target="_blank" rel="noopener" aria-label="Facebook">
                        <v-icon size="18">mdi-facebook</v-icon>
                    </v-btn>
                    <v-btn icon size="x-small" variant="flat" color="primary" href="https://www.instagram.com/swifty"
                        target="_blank" rel="noopener" aria-label="Instagram">
                        <v-icon size="18">mdi-instagram</v-icon>
                    </v-btn>
                    <v-btn icon size="x-small" variant="flat" color="primary" href="https://www.linkedin.com/company/swifty"
                        target="_blank" rel="noopener" aria-label="LinkedIn">
                        <v-icon size="18">mdi-linkedin</v-icon>
                    </v-btn>
                </div>
            </div>
        </v-container>
    </v-navigation-drawer>

    <!-- APP BAR -->
    <v-app-bar app color="background" elevation="0" class="app-bar px-4 px-md-8 py-2" 
        :class="{ 'app-bar-scrolled': isScrolled }" aria-label="main navigation">
        <!-- Logo -->
        <v-img v-if="!isMobile" :src="isDark ? `/logo_dark_mode.png` : `/logo_light_mode.png`" alt="JarasServis" contain
            class="cursor-pointer logo-image" @click="handleLogoClick" />
        <v-img v-else src="/logo_ikona.png" alt="JarasServis" class="cursor-pointer pa-0 ma-0 logo-image" max-width="100"
            @click="handleLogoClick" />

        <v-spacer></v-spacer>

        <!-- Desktop navigation -->
        <div v-if="!isMobile" class="d-flex align-center ga-1">
            <v-btn 
                v-for="item in navigationItems" 
                :key="item.text" 
                variant="text" 
                class="menu-button px-4"
                @click="(e) => onNavItemClick(e, item)" 
                :class="{ 'active-menu-item': isActive(item) }"
                :ripple="false">
                <span class="menu-text">{{ item.text }}</span>
                <span class="menu-indicator"></span>
            </v-btn>
            <v-divider vertical class="mx-2" thickness="2"></v-divider>
            <v-btn 
                @click="toggleThemeWithAnimation" 
                variant="text" 
                color="primary" 
                icon 
                class="theme-toggle-btn"
                :aria-label="isDark ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'">
                <v-icon ref="themeIconRef" class="theme-icon">
                    {{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}
                </v-icon>
            </v-btn>
        </div>

        <!-- Mobile menu button with animated hamburger -->
        <v-btn 
            v-else 
            icon 
            variant="text" 
            @click="drawer = true" 
            aria-label="otevřít menu"
            class="hamburger-btn">
            <div class="hamburger" :class="{ 'is-active': drawer }">
                <span></span>
                <span></span>
                <span></span>
            </div>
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
                <v-col cols="12" md="6">
                    <div>
                        <v-img v-if="!isMobile" src="/logo_dark_mode.png"
                            alt="Podlahy Swifty" contain max-width="250" class="cursor-pointer mb-4" @click="handleLogoClick" />
                        <v-img v-else src="/logo_ikona.png" alt="Podlahy Swifty" class="cursor-pointer pa-0 ma-0 mb-4"
                            max-width="120" @click="handleLogoClick" />
                        <p class="text-body-2">
                            Profesionální pokládka průmyslových podlah s důrazem na rychlost,
                            kvalitu a spolehlivost. Specializujeme se na epoxidové, polyuretanové
                            a průmyslové betonové podlahy.
                        </p>
                    </div>
                    <div class="mt-4">
                        <h4 class="text-subtitle-1 font-weight-bold">Sledujte nás</h4>
                        <div class="d-flex align-center justify-start ga-2 mt-2">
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
                    
                    <!-- Quick FAQ -->
                    <div class="mt-6">
                        <h4 class="text-subtitle-1 font-weight-bold mb-3">
                            <v-icon color="primary" size="small" class="mr-1">mdi-frequently-asked-questions</v-icon>
                            Časté dotazy
                        </h4>
                        <v-expansion-panels variant="accordion" class="footer-faq">
                            <v-expansion-panel>
                                <v-expansion-panel-title class="text-body-2 py-2">
                                    Jak dlouho trvá realizace?
                                </v-expansion-panel-title>
                                <v-expansion-panel-text class="text-body-2">
                                    Běžné projekty dokončíme do 72 hodin. U větších ploch pracujeme etapově, aby váš provoz nebyl omezen.
                                </v-expansion-panel-text>
                            </v-expansion-panel>
                            <v-expansion-panel>
                                <v-expansion-panel-title class="text-body-2 py-2">
                                    Jakou záruku poskytujete?
                                </v-expansion-panel-title>
                                <v-expansion-panel-text class="text-body-2">
                                    Na naše podlahy poskytujeme záruku až 5 let na celistvost povrchu a materiálové vady.
                                </v-expansion-panel-text>
                            </v-expansion-panel>
                            <v-expansion-panel>
                                <v-expansion-panel-title class="text-body-2 py-2">
                                    Pracujete i o víkendech?
                                </v-expansion-panel-title>
                                <v-expansion-panel-text class="text-body-2">
                                    Ano, realizujeme zakázky i o víkendech a svátcích, aby váš provoz nebyl přerušen.
                                </v-expansion-panel-text>
                            </v-expansion-panel>
                        </v-expansion-panels>
                    </div>
                </v-col>

                <!-- Quick Links & Contact Column -->
                <v-col cols="12" sm="6" md="3">
                    <div class="footer-section">
                        <h3 class="text-h6 font-weight-bold mb-4">
                            <v-icon color="primary" class="mr-2" size="small">mdi-navigation</v-icon>
                            Rychlá navigace
                        </h3>
                        <div class="footer-links">
                            <a 
                                v-for="item in navigationItems" 
                                :key="item.text"
                                @click="(e) => onNavItemClick(e, item)"
                                class="footer-link d-flex align-center mb-2"
                                href="#">
                                <v-icon size="x-small" class="mr-2 link-icon">mdi-chevron-right</v-icon>
                                {{ item.text }}
                            </a>
                        </div>
                    </div>
                </v-col>

                <!-- Contact Column -->
                <v-col cols="12" sm="6" md="3">
                    <div class="footer-section">
                        <h3 class="text-h6 font-weight-bold mb-4">
                            <v-icon color="primary" class="mr-2" size="small">mdi-phone</v-icon>
                            Kontakt
                        </h3>
                        <div class="footer-links">
                            <a href="tel:+420123456789" class="footer-link d-flex align-center mb-2">
                                <v-icon size="x-small" class="mr-2 link-icon">mdi-phone</v-icon>
                                +420 123 456 789
                            </a>
                            <a href="mailto:info@podlahy-swifty.cz" class="footer-link d-flex align-center mb-2">
                                <v-icon size="x-small" class="mr-2 link-icon">mdi-email</v-icon>
                                info@podlahy-swifty.cz
                            </a>
                        </div>
                    </div>
                </v-col>
            </v-row>

            <v-divider class="my-4" />

            <v-row align="center" justify="space-between">
                <v-col cols="auto">
                    <v-btn variant="text" size="small" to="/ochrana-osobnich-udaju">Ochrana osobních údajů</v-btn>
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
            { text: 'Naše Technologie', to: '#nase-technologie' },
            { text: 'O nás', to: '#o-nas' },
            { text: 'Kontakt', to: '#kontakt' }
        ]
    },
    lightMode: {
        type: Boolean,
        default: true
    }
})

const activeSection = ref('')


const route = useRoute()
const router = useRouter()
const theme = useTheme()


// UI state
const drawer = ref(false)
const isMobile = ref(false)
const isScrolled = ref(false)
let mql = null
let mqListener = null
let scrollTriggers = [] // Store ScrollTrigger instances for cleanup

// detect mobile only on client
onMounted(async () => {
    gsap.registerPlugin(ScrollTrigger)
    // Wait for DOM to be fully rendered
    await nextTick()

    // Scroll event listener for app bar elevation
    const handleScroll = () => {
        isScrolled.value = window.scrollY > 20
    }
    window.addEventListener('scroll', handleScroll)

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
        router.push('/')
    }
}

function onNavItemClick(event, item) {
    event.preventDefault()
    drawer.value = false

    // If we're not on the home page, navigate there first with the hash
    if (route.path !== '/') {
        router.push('/' + item.to)
        return
    }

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
const themeIconRef = ref(null)

function toggleTheme() {
    theme.global.name.value = isDark.value ? 'light' : 'dark'
    localStorage.setItem('theme', theme.global.name.value)
}

function toggleThemeWithAnimation() {
    // Animate the icon on click
    if (themeIconRef.value?.$el) {
        gsap.to(themeIconRef.value.$el, {
            rotation: '+=360',
            scale: 1.2,
            duration: 0.5,
            ease: 'back.out(1.7)',
            onComplete: () => {
                gsap.to(themeIconRef.value.$el, {
                    scale: 1,
                    duration: 0.2
                })
            }
        })
    }
    toggleTheme()
}

// Get icon for menu items based on index
function getMenuIcon(index) {
    const icons = [
        'mdi-rotate-3d-variant',
        'mdi-star-circle',
        'mdi-image-multiple',
        'mdi-information',
        'mdi-email'
    ]
    return icons[index] || 'mdi-circle-medium'
}
</script>
<style scoped>
a {
    color: rgb(var(--v-theme-primary));
    text-decoration: none;
}

/* ==================== APP BAR STYLES ==================== */
.app-bar {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border-bottom: 1px solid transparent;
}

.app-bar-scrolled {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08) !important;
    border-bottom: 1px solid rgba(var(--v-theme-primary), 0.1);
}

.logo-image {
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.logo-image:hover {
    transform: scale(1.05);
}

/* ==================== DESKTOP MENU STYLES ==================== */
.menu-button {
    position: relative;
    overflow: hidden;
    text-transform: none;
    letter-spacing: 0.3px;
    font-weight: 500;
    transition: all 0.3s ease;
    border-radius: 8px !important;
}

.menu-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgb(var(--v-theme-primary));
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 0;
}

.menu-button:hover::before {
    opacity: 0.08;
}

.menu-text {
    position: relative;
    z-index: 1;
    transition: all 0.3s ease;
}

.menu-indicator {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%) scaleX(0);
    width: 80%;
    height: 3px;
    background: rgb(var(--v-theme-primary));
    border-radius: 3px 3px 0 0;
    transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    z-index: 1;
}

.active-menu-item .menu-text {
    color: rgb(var(--v-theme-primary));
    font-weight: 600;
}

.active-menu-item .menu-indicator {
    transform: translateX(-50%) scaleX(1);
}

.menu-button:hover .menu-indicator {
    transform: translateX(-50%) scaleX(0.5);
    opacity: 0.5;
}

.active-menu-item:hover .menu-indicator {
    transform: translateX(-50%) scaleX(1);
    opacity: 1;
}

/* ==================== THEME TOGGLE BUTTON ==================== */
.theme-toggle-btn {
    position: relative;
    overflow: visible;
}

.theme-icon {
    transition: filter 0.3s ease, color 0.3s ease;
}

.theme-toggle-btn:hover .theme-icon {
    filter: drop-shadow(0 0 8px rgb(var(--v-theme-primary)));
    color: rgb(var(--v-theme-primary));
}

.theme-toggle-btn:hover {
    background: rgba(var(--v-theme-primary), 0.1);
}

/* ==================== ANIMATED HAMBURGER ==================== */
.hamburger-btn {
    padding: 8px !important;
}

.hamburger {
    width: 24px;
    height: 18px;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    cursor: pointer;
}

.hamburger span {
    display: block;
    height: 2px;
    width: 100%;
    background: currentColor;
    border-radius: 2px;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    transform-origin: center;
}

.hamburger span:nth-child(1) {
    width: 100%;
}

.hamburger span:nth-child(2) {
    width: 80%;
    align-self: center;
}

.hamburger span:nth-child(3) {
    width: 100%;
}

.hamburger:hover span:nth-child(2) {
    width: 100%;
}

.hamburger.is-active span:nth-child(1) {
    transform: translateY(8px) rotate(45deg);
}

.hamburger.is-active span:nth-child(2) {
    opacity: 0;
    transform: scaleX(0);
}

.hamburger.is-active span:nth-child(3) {
    transform: translateY(-8px) rotate(-45deg);
}

/* ==================== MOBILE DRAWER STYLES ==================== */
.mobile-drawer {
    background: rgba(var(--v-theme-background), 0.98) !important;
    backdrop-filter: blur(20px);
}

.drawer-header {
    background: rgba(var(--v-theme-surface), 0.05);
    border-bottom: 1px solid rgba(var(--v-theme-primary), 0.1);
}

.mobile-menu-item {
    margin: 4px 12px;
    border-radius: 12px !important;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
}

.mobile-menu-item::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 4px;
    height: 100%;
    background: rgb(var(--v-theme-primary));
    transform: scaleY(0);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.mobile-menu-item.active::before {
    transform: scaleY(1);
}

.mobile-menu-item:hover {
    background: rgba(var(--v-theme-primary), 0.08);
    transform: translateX(4px);
}

.mobile-menu-item.active {
    background: rgba(var(--v-theme-primary), 0.12);
}

.drawer-footer {
    background: rgba(var(--v-theme-surface), 0.05);
    border-top: 1px solid rgba(var(--v-theme-primary), 0.1);
}

/* ==================== ANIMATIONS ==================== */
@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(20px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.mobile-menu-item {
    animation: slideInRight 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    opacity: 0;
}

/* ==================== RESPONSIVE ADJUSTMENTS ==================== */
@media (max-width: 959px) {
    .app-bar {
        padding: 8px 16px !important;
    }
}

@media (min-width: 960px) {
    .menu-button {
        min-width: unset;
        padding: 8px 16px !important;
    }
}

/* ==================== ACCESSIBILITY ==================== */
@media (prefers-reduced-motion: reduce) {
    .menu-button,
    .menu-indicator,
    .mobile-menu-item,
    .hamburger span,
    .theme-icon,
    .logo-image {
        transition: none !important;
        animation: none !important;
    }
}

/* Focus visible states */
.menu-button:focus-visible,
.hamburger-btn:focus-visible,
.theme-toggle-btn:focus-visible {
    outline: 2px solid rgb(var(--v-theme-primary));
    outline-offset: 4px;
}

/* ==================== FOOTER STYLES ==================== */

.footer-section h3 {
    position: relative;
    padding-bottom: 12px;
}

.footer-section h3::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 40px;
    height: 3px;
    background: rgb(var(--v-theme-primary));
    border-radius: 2px;
}

.footer-links {
    display: flex;
    flex-direction: column;
}

.footer-link {
    position: relative;
    color: rgba(var(--v-theme-on-surface), 0.7);
    text-decoration: none;
    transition: all 0.3s ease;
    padding: 6px 0;
    cursor: pointer;
}

.footer-link:hover {
    color: rgb(var(--v-theme-primary));
    padding-left: 8px;
}

.footer-link .link-icon {
    transition: transform 0.3s ease;
    opacity: 0.5;
}

.footer-link:hover .link-icon {
    transform: translateX(4px);
    opacity: 1;
}

.footer-bottom {
    background: rgba(var(--v-theme-surface), 0.5);
    border-top: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
    padding: 24px 0;
}

.privacy-link:hover {
    color: rgb(var(--v-theme-primary)) !important;
}

/* Responsive footer adjustments */
@media (max-width: 599px) {
    .footer-wrapper {
        margin-top: 60px;
    }

    .footer-brand {
        max-width: 100%;
    }
    
    .footer-section h3 {
        font-size: 1.1rem;
    }
}

/* Footer FAQ styles */
.footer-faq {
    background: transparent !important;
}

.footer-faq .v-expansion-panel {
    background: rgba(var(--v-theme-primary), 0.05) !important;
    margin-bottom: 4px;
    border-radius: 8px !important;
}

.footer-faq .v-expansion-panel-title {
    min-height: 40px !important;
    padding: 8px 12px !important;
    font-weight: 500;
}

.footer-faq .v-expansion-panel-text__wrapper {
    padding: 8px 12px 12px !important;
}

.footer-faq .v-expansion-panel--active {
    border: 1px solid rgba(var(--v-theme-primary), 0.3);
}
</style>