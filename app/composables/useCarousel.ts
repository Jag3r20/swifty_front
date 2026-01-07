import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue';

export const useCarousel = (projects: any) => {
  const carouselTrack = ref<HTMLElement | null>(null);
  const carouselContainer = ref<HTMLElement | null>(null);
  const isTransitioning = ref(false);
  const activeCards = ref<number[]>([]);
  const screenWidth = ref(0);
  const touchStartX = ref(0);
  const touchEndX = ref(0);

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
    if (!carouselWrapper) return;

    // Ensure overflow is hidden during transition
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
        if (!carouselTrack.value) return;
        
        // Animate: slide left
        $gsap.to(carouselTrack.value, {
          x: `-${100 / cardsToShow}%`,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete: () => {
            if (!carouselTrack.value) return;
            
            // Remove first card after animation
            activeCards.value = activeCards.value.slice(1);
            // Reset position immediately for next animation
            $gsap.set(carouselTrack.value, { x: '0%', clearProps: 'transform' });
            isTransitioning.value = false;
            carouselWrapper.style.overflow = 'hidden';
          }
        });
      });
    } else {
      // Add previous card to the beginning before animating
      const prevIndex = (activeCards.value[0] - 1 + totalProjects) % totalProjects;
      activeCards.value = [prevIndex, ...activeCards.value];
      
      // Wait for Vue to render the new card
      nextTick(() => {
        if (!carouselTrack.value) return;
        
        // Set initial position to the left without animation
        $gsap.set(carouselTrack.value, { x: `-${100 / cardsToShow}%`, clearProps: 'none' });
        
        // Small delay to ensure render
        requestAnimationFrame(() => {
          if (!carouselTrack.value) return;
          
          // Animate: slide right
          $gsap.to(carouselTrack.value, {
            x: '0%',
            duration: 0.6,
            ease: 'power2.inOut',
            onComplete: () => {
              if (!carouselTrack.value) return;
              
              // Remove last card after animation
              activeCards.value = activeCards.value.slice(0, -1);
              // Clear transform
              $gsap.set(carouselTrack.value, { clearProps: 'transform' });
              isTransitioning.value = false;
              carouselWrapper.style.overflow = 'hidden';
            }
          });
        });
      });
    }
  };

  // Update screen size and reinitialize cards
  const updateScreenSize = () => {
    screenWidth.value = window.innerWidth;
    initializeActiveCards();
  };

  // Handle touch start for mobile swipe
  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.value = e.touches[0].clientX;
  };

  // Handle touch move
  const handleTouchMove = (e: TouchEvent) => {
    touchEndX.value = e.touches[0].clientX;
  };

  // Handle touch end for mobile swipe
  const handleTouchEnd = () => {
    if (!touchStartX.value || !touchEndX.value) return;
    
    const difference = touchStartX.value - touchEndX.value;
    const threshold = 50; // Minimum swipe distance

    if (Math.abs(difference) > threshold) {
      if (difference > 0) {
        // Swipe left - next
        slideCarousel('next');
      } else {
        // Swipe right - prev
        slideCarousel('prev');
      }
    }

    // Reset values
    touchStartX.value = 0;
    touchEndX.value = 0;
  };

  // Initialize on mount
  onMounted(() => {
    updateScreenSize();
    window.addEventListener('resize', updateScreenSize);
    initializeActiveCards();

    // Add touch event listeners for mobile
    if (carouselContainer.value) {
      carouselContainer.value.addEventListener('touchstart', handleTouchStart, { passive: true });
      carouselContainer.value.addEventListener('touchmove', handleTouchMove, { passive: true });
      carouselContainer.value.addEventListener('touchend', handleTouchEnd);
    }
  });

  // Cleanup on unmount
  onUnmounted(() => {
    window.removeEventListener('resize', updateScreenSize);
    
    // Remove touch event listeners
    if (carouselContainer.value) {
      carouselContainer.value.removeEventListener('touchstart', handleTouchStart);
      carouselContainer.value.removeEventListener('touchmove', handleTouchMove);
      carouselContainer.value.removeEventListener('touchend', handleTouchEnd);
    }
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
