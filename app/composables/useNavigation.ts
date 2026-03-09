import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

export interface NavItem {
  text: string
  to: string
}

export const navigationItems: NavItem[] = [
  { text: 'Naše Práce', to: '#nase-prace' },
  { text: 'Proč my', to: '#proc-my' },
  { text: 'Naše Technologie', to: '#nase-technologie' },
  { text: 'O nás', to: '#o-nas' },
  { text: 'Průběh spolupráce', to: '#prubeh-spoluprace' },
  { text: 'Kontakt', to: '#kontakt' },
]

export const useNavigation = () => {
  const route = useRoute()
  const router = useRouter()
  // useState ensures all composable instances share the same reactive state
  const drawer = useState('nav-drawer', () => false)
  const activeSection = useState('nav-active-section', () => '')

  let scrollTriggers: ScrollTrigger[] = []

  const isActive = (item: NavItem) => activeSection.value === item.to

  function handleLogoClick() {
    drawer.value = false
    if (route.path === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      router.push('/')
    }
  }

  function onNavItemClick(event: Event, item: NavItem) {
    event.preventDefault()
    drawer.value = false

    if (route.path !== '/') {
      router.push('/' + item.to)
      return
    }

    const id = item.to.replace('#', '')
    const target = document.getElementById(id)
    if (!target) return

    gsap.registerPlugin(ScrollToPlugin)
    gsap.to(window, {
      duration: 0.2,
      ease: 'power3.out',
      scrollTo: { y: target.offsetTop - 30 },
    })
  }

  async function setupScrollTriggers() {
    gsap.registerPlugin(ScrollTrigger)
    await nextTick()

    navigationItems.forEach((item) => {
      const id = item.to.replace('#', '')
      const element = document.getElementById(id)
      if (!element) return

      const trigger = ScrollTrigger.create({
        trigger: element,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => { activeSection.value = item.to },
        onEnterBack: () => { activeSection.value = item.to },
      })

      scrollTriggers.push(trigger)
    })

    ScrollTrigger.refresh()
  }

  function cleanupScrollTriggers() {
    scrollTriggers.forEach((t) => t.kill())
    scrollTriggers = []
  }

  return {
    navigationItems,
    drawer,
    activeSection,
    isActive,
    handleLogoClick,
    onNavItemClick,
    setupScrollTriggers,
    cleanupScrollTriggers,
  }
}
