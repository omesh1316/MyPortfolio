import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

/**
 * Reusable wrapper component for scroll reveal animations
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components to animate
 * @param {string} props.animation - Animation type: 'fade-up', 'fade-left', 'fade-right', 'zoom-in', etc.
 * @param {number} props.threshold - Visibility threshold (0-1)
 * @param {string} props.className - Additional CSS classes
 */
const ScrollRevealWrapper = ({ 
  children, 
  animation = "fade-up", 
  threshold = 0.1,
  className = "" 
}) => {
  const [ref, isVisible] = useScrollReveal(threshold);

  return (
    <div
      ref={ref}
      className={`${animation}-${isVisible ? 'visible' : 'hidden'} ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollRevealWrapper;
