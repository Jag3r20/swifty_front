/**
 * Shared GSAP animation constants.
 * Centralises all magic numbers so changing a value propagates everywhere.
 */

export const ANIM = {
  // Durations (seconds)
  duration: {
    fast: 0.3,
    normal: 0.5,
    slow: 0.8,
    enter: 1.0,
    hero: 1.2,
  },

  // Easing strings
  ease: {
    enter: 'power3.out',
    exit: 'power2.in',
    bounce: 'back.out(1.2)',
    elastic: 'elastic.out(1, 0.5)',
    smooth: 'power4.out',
  },

  // ScrollTrigger start positions
  scrollStart: {
    early: 'top 85%',
    normal: 'top 80%',
    late: 'top 70%',
  },

  // Common from-state offsets
  offset: {
    y: { small: 30, normal: 50, large: 100 },
    x: { normal: 50, large: 200 },
  },

  // Stagger delay between items
  stagger: 0.15,
} as const
