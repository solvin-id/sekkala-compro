/**
 * Centralized Framer Motion animation variants library
 * for the Dark Academia / Digital Paper landing page
 */

// Softer, weightier easing curve for Dark Academia aesthetic
export const academiaEase = [0.25, 0.46, 0.45, 0.94] as const

// Fade in from bottom with slide up
export const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: academiaEase },
  },
}

// Stagger children animations
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

// Scale in animation
export const scaleIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.9, ease: 'easeOut' },
  },
}

// Slide in from left
export const slideInFromLeft = {
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 1.2, ease: academiaEase },
  },
}

// Slide in from right
export const slideInFromRight = {
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 1.2, ease: academiaEase },
  },
}

// Hero text animation with clipping mask effect
export const heroTextVariants = {
  hidden: { y: 100, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.15,
      duration: 1.2,
      ease: academiaEase,
    },
  }),
}

// Feature card hover animation
export const featureCardHover = {
  rest: {
    scale: 1,
    borderColor: 'rgba(232, 228, 216, 0.2)',
  },
  hover: {
    scale: 1.02,
    borderColor: 'rgba(244, 224, 77, 0.4)',
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

// Magnetic button effect
export const magneticEffect = {
  rest: { x: 0, y: 0 },
  hover: (position: { x: number; y: number }) => ({
    x: position.x,
    y: position.y,
    transition: {
      type: 'spring',
      stiffness: 150,
      damping: 15,
    },
  }),
}

// Curtain reveal effect for footer
export const curtainReveal = {
  hidden: { y: '100%' },
  visible: {
    y: 0,
    transition: {
      duration: 1.8,
      ease: academiaEase,
    },
  },
}

// Marquee infinite scroll
export const marqueeScroll = {
  animate: {
    x: '-50%',
    transition: {
      duration: 30,
      repeat: Infinity,
      ease: 'linear',
    },
  },
}

// Opacity reveal on scroll (for Mission section)
export const opacityReveal = {
  initial: 0.2,
  animate: 1,
  exit: 0.8,
}
