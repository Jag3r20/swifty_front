import { onMounted } from 'vue';

export const useScrollAnimations = () => {
  const initScrollAnimations = () => {
    const { $gsap, $ScrollTrigger } = useNuxtApp();

    // Hero section animations
    $gsap.fromTo(
      '.hero-title',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hero-title',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    $gsap.fromTo(
      '.hero-subtitle',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hero-subtitle',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Services cards stagger animation
    $gsap.fromTo(
      '.service-card',
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // About section text animation
    $gsap.fromTo(
      '.about-content',
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Contact section animation
    $gsap.fromTo(
      '.contact-card',
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.contact-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  };

  onMounted(() => {
    initScrollAnimations();
  });

  return {
    initScrollAnimations
  };
};
