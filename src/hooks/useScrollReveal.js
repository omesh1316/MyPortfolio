import { useEffect, useRef, useState } from "react";

/**
 * Custom hook for scroll reveal animations
 * @param {number} threshold - Percentage of element visible before triggering (0-1)
 * @param {string} rootMargin - Margin around root element
 * @returns {Array} [ref, isVisible] - Ref to attach to element and visibility state
 */
export const useScrollReveal = (threshold = 0.1, rootMargin = "0px") => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger animation only once when element enters viewport
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold, rootMargin }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    // Cleanup observer on unmount
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold, rootMargin, isVisible]);

  return [ref, isVisible];
};
