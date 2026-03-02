import { useTheme } from 'vuetify'
import { gsap } from 'gsap'

export const useThemeToggle = () => {
  const theme = useTheme()
  const isDark = computed(() => theme.global.name.value === 'dark')

  function toggleTheme() {
    theme.global.name.value = isDark.value ? 'light' : 'dark'
    localStorage.setItem('theme', theme.global.name.value)
  }

  function toggleThemeWithAnimation(iconEl: HTMLElement | null) {
    if (iconEl) {
      gsap.to(iconEl, {
        rotation: '+=360',
        scale: 1.2,
        duration: 0.5,
        ease: 'back.out(1.7)',
        onComplete: () => gsap.to(iconEl, { scale: 1, duration: 0.2 }),
      })
    }
    toggleTheme()
  }

  function initTheme(lightModeDefault = true) {
    const saved = localStorage.getItem('theme')
    theme.global.name.value = saved ?? (lightModeDefault ? 'light' : 'dark')
  }

  return { isDark, toggleTheme, toggleThemeWithAnimation, initTheme }
}
