import { ANIM } from '~/constants/animations'

/**
 * Reusable GSAP animation helpers.
 * Each component owns its own scroll animations — import helpers from here
 * to stay consistent across the codebase instead of repeating raw GSAP calls.
 *
 * Usage inside a component's onMounted:
 *   const { animateIn, staggerIn, slideFrom } = useGsapAnimation()
 *   animateIn('.hero-title')
 *   staggerIn('.service-card', { trigger: '.services-section' })
 */
export const useGsapAnimation = () => {
  const { $gsap } = useNuxtApp()

  /**
   * Fade + slide up from below. Good for cards, text blocks.
   */
  const animateIn = (
    target: string | Element,
    options: {
      trigger?: string | Element
      delay?: number
      duration?: number
      scrollStart?: string
    } = {}
  ) => {
    const {
      trigger = target,
      delay = 0,
      duration = ANIM.duration.enter,
      scrollStart = ANIM.scrollStart.normal,
    } = options

    $gsap.fromTo(
      target,
      { opacity: 0, y: ANIM.offset.y.normal },
      {
        opacity: 1,
        y: 0,
        delay,
        duration,
        ease: ANIM.ease.enter,
        scrollTrigger: { trigger, start: scrollStart, once: true },
      }
    )
  }

  /**
   * Staggered fade + slide up for lists of elements.
   */
  const staggerIn = (
    target: string,
    options: {
      trigger?: string | Element
      duration?: number
      scrollStart?: string
      stagger?: number
    } = {}
  ) => {
    const {
      trigger = target,
      duration = ANIM.duration.slow,
      scrollStart = ANIM.scrollStart.normal,
      stagger = ANIM.stagger,
    } = options

    $gsap.fromTo(
      target,
      { opacity: 0, y: ANIM.offset.y.normal, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration,
        stagger,
        ease: ANIM.ease.enter,
        scrollTrigger: { trigger, start: scrollStart, once: true },
      }
    )
  }

  /**
   * Slide in from the left or right. Good for titles and section headings.
   */
  const slideFrom = (
    target: string | Element,
    direction: 'left' | 'right',
    options: {
      trigger?: string | Element
      delay?: number
      duration?: number
      scrollStart?: string
    } = {}
  ) => {
    const {
      trigger = target,
      delay = 0,
      duration = ANIM.duration.hero,
      scrollStart = ANIM.scrollStart.normal,
    } = options

    const xFrom = direction === 'left' ? -ANIM.offset.x.large : ANIM.offset.x.large

    $gsap.fromTo(
      target,
      { opacity: 0, x: xFrom },
      {
        opacity: 1,
        x: 0,
        delay,
        duration,
        ease: ANIM.ease.bounce,
        scrollTrigger: { trigger, start: scrollStart, once: true },
      }
    )
  }

  /**
   * Scale + fade in. Good for contact cards, CTAs.
   */
  const scaleIn = (
    target: string | Element,
    options: {
      trigger?: string | Element
      duration?: number
      scrollStart?: string
    } = {}
  ) => {
    const {
      trigger = target,
      duration = ANIM.duration.enter,
      scrollStart = ANIM.scrollStart.late,
    } = options

    $gsap.fromTo(
      target,
      { opacity: 0, scale: 0.85 },
      {
        opacity: 1,
        scale: 1,
        duration,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger, start: scrollStart, once: true },
      }
    )
  }

  /**
   * Staggered slide up with back easing. Good for timeline/step items.
   */
  const staggerUp = (
    target: string,
    options: {
      trigger?: string | Element
      scrollStart?: string
    } = {}
  ) => {
    const { trigger = target, scrollStart = ANIM.scrollStart.late } = options

    $gsap.utils.toArray<Element>(target).forEach((el, index) => {
      $gsap.fromTo(
        el,
        { opacity: 0, y: ANIM.offset.y.large },
        {
          opacity: 1,
          y: 0,
          duration: ANIM.duration.slow + index * 0.15,
          ease: ANIM.ease.bounce,
          scrollTrigger: { trigger: el, start: scrollStart, once: true },
        }
      )
    })
  }

  return { animateIn, staggerIn, slideFrom, scaleIn, staggerUp }
}
