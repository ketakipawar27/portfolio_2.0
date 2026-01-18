import { Variants, TargetAndTransition } from 'framer-motion';

/**
 * Standard professional motion constants.
 * Unified to ensure a cohesive "product" feel across the site.
 */
export const BASE_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];
export const DURATION_STANDARD = 0.5;
export const DURATION_SMOOTH = 0.6;
export const DURATION_MICRO = 0.2;

/**
 * Shared Animation Variants
 */

// Simple opacity fade-in
export const FADE_IN: Variants = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: { duration: DURATION_SMOOTH, ease: BASE_EASE }
  }
};

// Standard fade-up variant
export const FADE_UP: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: DURATION_SMOOTH, 
      ease: BASE_EASE 
    } 
  }
};

// Root container that staggers its children
export const STAGGER_CONTAINER: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    }
  }
};

// Standard fade-up animation for individual items
export const FADE_UP_ITEM: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: DURATION_STANDARD, 
      ease: BASE_EASE 
    } 
  }
};

// Section-level reveal
export const SECTION_REVEAL: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: DURATION_SMOOTH, 
      ease: BASE_EASE 
    } 
  }
};

/**
 * Interaction Transitions - Micro-interactions
 * Defined with slightly faster durations for responsiveness.
 */

export const BUTTON_HOVER: TargetAndTransition = {
  scale: 1.03,
  transition: { duration: DURATION_MICRO, ease: "easeOut" }
};

export const BUTTON_TAP: TargetAndTransition = {
  scale: 0.97,
  transition: { duration: 0.1, ease: "easeInOut" }
};

export const CARD_HOVER: TargetAndTransition = {
  y: -4,
  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
  transition: { duration: DURATION_MICRO, ease: "easeOut" }
};

export const NAV_ITEM_TAP: TargetAndTransition = {
  scale: 0.95,
  transition: { duration: 0.1 }
};

// Exporting standard viewport config for reuse
export const STANDARD_VIEWPORT = { once: true, margin: "-100px" };
