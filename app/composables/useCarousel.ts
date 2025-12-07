import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue';

export const useCarousel = (projects: any) => {
  const carouselTrack = ref<HTMLElement | null>(null);
  const carouselContainer = ref<HTMLElement | null>(null);
  const isTransitioning = ref(false);
  const activeCards = ref<number[]>([]);
  const screenWidth = ref(0);

  // Responsive configuration based on screen width
  const responsiveConfig = computed(() => {
    if (screenWidth.value < 600) {
      return { cardsToShow: 1, gap: 8 };
    } else if (screenWidth.value < 960) {
      return { cardsToShow: 2, gap: 12 };
    } else {
      return { cardsToShow: 3, gap: 16 };
    }
  });

  // Initialize active cards based on screen size
  const initializeActiveCards = () => {
    const cardsToShow = responsiveConfig.value.cardsToShow;
    activeCards.value = Array.from({ length: cardsToShow }, (_, i) => i);
  };

  // Get displayed projects based on active card indices
  const displayedProjects = computed(() => {
    return activeCards.value.map(index => {
      const project = projects.value[index % projects.value.length];
      return {
        ...project,
        uniqueId: `${project.id}-${index}`
      };
    });
  });

  // Slide carousel in specified direction
  const slideCarousel = (direction: 'next' | 'prev') => {
    if (isTransitioning.value || !carouselTrack.value) return;

    const carouselWrapper = document.getElementsByClassName('custom-carousel-container')[0] as HTMLElement;

    carouselWrapper.style.overflow = 'hidden';

    const cardsToShow = responsiveConfig.value.cardsToShow;
    const totalProjects = projects.value.length;
    
    isTransitioning.value = true;

    // Get GSAP from nuxt app
    const { $gsap } = useNuxtApp();

    if (direction === 'next') {
      // Add next card to the end before animating
      const nextIndex = (activeCards.value[activeCards.value.length - 1] + 1) % totalProjects;
      activeCards.value = [...activeCards.value, nextIndex];
      
      // Wait for Vue to render the new card
      nextTick(() => {
        // Animate: slide left
        $gsap.to(carouselTrack.value, {
          x: `-${100 / cardsToShow}%`,
          duration: 0.7,
          ease: 'power3.inOut',
          onComplete: () => {
            // Remove first card after animation
            activeCards.value = activeCards.value.slice(1);
            // Reset position for next animation
            $gsap.set(carouselTrack.value, { x: '0%' });
            isTransitioning.value = false;
            carouselWrapper.style.overflow = 'visible';
          }
        });
      });
    } else {
      // Add previous card to the beginning before animating
      const prevIndex = (activeCards.value[0] - 1 + totalProjects) % totalProjects;
      activeCards.value = [prevIndex, ...activeCards.value];
      
      // Wait for Vue to render the new card
      nextTick(() => {
        // Set initial position to the left
        $gsap.set(carouselTrack.value, { x: `-${100 / cardsToShow}%` });
        
        // Animate: slide right
        $gsap.to(carouselTrack.value, {
          x: '0%',
          duration: 0.7,
          ease: 'power3.inOut',
          onComplete: () => {
            // Remove last card after animation
            activeCards.value = activeCards.value.slice(0, -1);
            isTransitioning.value = false;
            carouselWrapper.style.overflow = 'visible';
          }
        });
      });
    }
  };

  // Update screen size and reinitialize cards
  const updateScreenSize = () => {
    screenWidth.value = window.innerWidth;
    initializeActiveCards();
  };

  // Initialize on mount
  onMounted(() => {
    updateScreenSize();
    window.addEventListener('resize', updateScreenSize);
    initializeActiveCards();
  });

  // Cleanup on unmount
  onUnmounted(() => {
    window.removeEventListener('resize', updateScreenSize);
  });

  return {
    carouselTrack,
    carouselContainer,
    isTransitioning,
    activeCards,
    displayedProjects,
    responsiveConfig,
    slideCarousel,
    screenWidth
  };
};
