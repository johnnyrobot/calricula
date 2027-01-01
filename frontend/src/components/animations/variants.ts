import { Transition } from 'framer-motion';


// ===========================================
// Transition Presets
// ===========================================

export const transitions = {
  // Fast - for micro-interactions
  fast: {
    duration: 0.15,
    ease: 'easeOut',
  } as Transition,

  // Default - for most animations
  default: {
    duration: 0.2,
    ease: 'easeOut',
  } as Transition,

  // Medium - for page transitions
  medium: {
    duration: 0.3,
    ease: 'easeInOut',
  } as Transition,

  // Slow - for dramatic reveals
  slow: {
    duration: 0.5,
    ease: 'easeInOut',
  } as Transition,

  // Spring - for bouncy feel
  spring: {
    type: 'spring',
    stiffness: 300,
    damping: 25,
  } as Transition,

  // Gentle spring - less bouncy
  gentleSpring: {
    type: 'spring',
    stiffness: 200,
    damping: 30,
  } as Transition,
};

