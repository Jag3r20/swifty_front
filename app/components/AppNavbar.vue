<template>
    <v-app-bar app color="background" elevation="0" class="app-bar d-flex px-4 px-md-8" 
        :class="{ 'app-bar-scrolled': isScrolled }" aria-label="main navigation">
        <!-- Logo -->
        <v-img v-if="!isMobile" :src="isDark ? '/logo_dark_mode.webp' : '/logo_light_mode.webp'" alt="Podlahy Swifty"
            width="220" max-width="220" class="cursor-pointer logo-image" @click="handleLogoClick" />
        <v-img v-else src="/logo_ikona.webp" alt="Podlahy Swifty" class="cursor-pointer logo-image" max-width="100"
            @click="handleLogoClick" />

        <v-spacer />

        <!-- Desktop navigation -->
        <div v-if="!isMobile" class="d-flex align-center ga-1">
            <v-btn v-for="item in navigationItems" :key="item.text" variant="text" class="menu-button px-4"
                @click="(e) => onNavItemClick(e, item)" :class="{ 'active-menu-item': isActive(item) }" :ripple="false">
                <span class="menu-text">{{ item.text }}</span>
                <span class="menu-indicator"></span>
            </v-btn>
            <v-divider vertical class="mx-3" thickness="1" />
            <v-btn
                color="primary"
                variant="flat"
                rounded="lg"
                size="small"
                class="cta-btn"
                @click="(e) => onNavItemClick(e, contactItem)"
            >
                <v-icon start size="16">mdi-message-text-outline</v-icon>
                Nezávazná poptávka
            </v-btn>
            <v-btn @click="handleThemeToggle" variant="text" color="primary" icon class="theme-toggle-btn"
                :aria-label="isDark ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'">
                <v-icon ref="themeIconRef" class="theme-icon">
                    {{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}
                </v-icon>
            </v-btn>
        </div>

        <!-- Mobile hamburger -->
        <v-btn v-else icon variant="text" @click="drawer = true" aria-label="otevřít menu" class="hamburger-btn">
            <div class="hamburger" :class="{ 'is-active': drawer }">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </v-btn>
    </v-app-bar>
</template>

<script setup lang="ts">
import type { NavItem } from '~/composables/useNavigation'
import { useThemeToggle } from '~/composables/useThemeToggle'

const { navigationItems, drawer, isActive, handleLogoClick, onNavItemClick } = useNavigation()
const { isDark, toggleThemeWithAnimation } = useThemeToggle()
const { $gsap } = useNuxtApp()

const contactItem = navigationItems.find(i => i.to === '#kontakt')!

const props = defineProps<{ isMobile: boolean; isScrolled: boolean }>()

const themeIconRef = ref<{ $el: HTMLElement } | null>(null)

function handleThemeToggle() {
    toggleThemeWithAnimation(themeIconRef.value?.$el ?? null)
}

// Animate navbar padding with GSAP (CSS transitions can't beat Vuetify's JS height recalc)
onMounted(() => {
    const bar = document.querySelector('.app-bar') as HTMLElement
    if (bar) {
        $gsap.set(bar, { paddingTop: 24, paddingBottom: 24 })
    }
})

watch(() => props.isScrolled, (scrolled) => {
    const bar = document.querySelector('.app-bar') as HTMLElement
    if (!bar) return
    $gsap.to(bar, {
        paddingTop: scrolled ? 8 : 24,
        paddingBottom: scrolled ? 8 : 24,
        duration: 0.4,
        ease: 'power2.out',
        overwrite: true,
    })
})
</script>
