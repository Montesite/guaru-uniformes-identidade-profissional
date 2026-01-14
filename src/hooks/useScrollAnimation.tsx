import { useEffect, useRef, useState } from 'react';

interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
}

export const useScrollAnimation = (options: UseScrollAnimationOptions = {}) => {
  const { threshold = 0.1, rootMargin = '0px', triggerOnce = true, delay = 0 } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            setTimeout(() => setIsVisible(true), delay);
          } else {
            setIsVisible(true);
          }
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce, delay]);

  return { ref, isVisible };
};

// Hook for staggered animations on multiple items
export const useStaggerAnimation = (itemCount: number, baseDelay: number = 100) => {
  const { ref, isVisible } = useScrollAnimation();
  
  const getItemDelay = (index: number) => index * baseDelay;
  
  const getItemStyle = (index: number) => ({
    transitionDelay: `${getItemDelay(index)}ms`,
  });
  
  const getItemClass = (index: number) => 
    `transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`;

  return { ref, isVisible, getItemDelay, getItemStyle, getItemClass };
};

// Animation variants for different effects
export const animationVariants = {
  fadeUp: {
    hidden: 'opacity-0 translate-y-8',
    visible: 'opacity-100 translate-y-0',
  },
  fadeDown: {
    hidden: 'opacity-0 -translate-y-8',
    visible: 'opacity-100 translate-y-0',
  },
  fadeLeft: {
    hidden: 'opacity-0 translate-x-8',
    visible: 'opacity-100 translate-x-0',
  },
  fadeRight: {
    hidden: 'opacity-0 -translate-x-8',
    visible: 'opacity-100 translate-x-0',
  },
  scaleUp: {
    hidden: 'opacity-0 scale-95',
    visible: 'opacity-100 scale-100',
  },
  rotateIn: {
    hidden: 'opacity-0 rotate-6 scale-95',
    visible: 'opacity-100 rotate-0 scale-100',
  },
};

export type AnimationVariant = keyof typeof animationVariants;

export const useAnimationVariant = (variant: AnimationVariant, options: UseScrollAnimationOptions = {}) => {
  const { ref, isVisible } = useScrollAnimation(options);
  const variantClasses = animationVariants[variant];
  
  const className = `transition-all duration-700 ${isVisible ? variantClasses.visible : variantClasses.hidden}`;
  
  return { ref, isVisible, className };
};
