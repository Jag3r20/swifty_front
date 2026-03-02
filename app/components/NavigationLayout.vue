<template>
    <AppMobileDrawer v-if="isMobile" />
    <AppNavbar :isMobile="isMobile" :isScrolled="isScrolled" />

    <v-main>
        <slot />
    </v-main>

    <AppFooter :isMobile="isMobile" />
</template>

<script setup lang="ts">
import { useThemeToggle } from '~/composables/useThemeToggle'

const props = defineProps<{ lightMode?: boolean }>()

const { setupScrollTriggers, cleanupScrollTriggers } = useNavigation()
const { initTheme } = useThemeToggle()

const isMobile = ref(false)
const isScrolled = ref(false)
let mql: MediaQueryList | null = null
let mqListener: ((e: MediaQueryListEvent) => void) | null = null

onMounted(async () => {
    await nextTick()

    initTheme(props.lightMode ?? true)
    setupScrollTriggers()

    const handleScroll = () => {
        isScrolled.value = window.scrollY > 20
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    mql = window.matchMedia('(max-width: 1279.98px)')
    isMobile.value = mql.matches

    mqListener = (e: MediaQueryListEvent) => {
        isMobile.value = e.matches
        if (!e.matches) {
            const { drawer } = useNavigation()
            drawer.value = false
        }
    }

    mql.addEventListener('change', mqListener)
})

onBeforeUnmount(() => {
    cleanupScrollTriggers()
    if (mql && mqListener) {
        mql.removeEventListener('change', mqListener)
    }
})

const route = useRoute()
watch(() => route.path, () => {
    const { drawer } = useNavigation()
    drawer.value = false
})
</script>
