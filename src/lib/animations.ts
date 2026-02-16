/**
 * Centralized Framer Motion animation variants library
 * for the Dark Swiss Modernism landing page
 */

// Smooth easing curve for Swiss design aesthetic
export const swissEase = [0.65, 0, 0.35, 1] as const

// Fade in from bottom with slide up
export const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: swissEase },
  },
}

// Stagger children animations
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

// Scale in animation
export const scaleIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

// Slide in from left
export const slideInFromLeft = {
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: swissEase },
  },
}

// Slide in from right
export const slideInFromRight = {
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: swissEase },
  },
}

// Hero text animation with clipping mask effect
export const heroTextVariants = {
  hidden: { y: 100, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: swissEase,
    },
  }),
}

// Feature card hover animation
export const featureCardHover = {
  rest: {
    scale: 1,
    borderColor: 'rgba(240, 240, 240, 0.1)',
  },
  hover: {
    scale: 1.02,
    borderColor: 'rgba(0, 212, 255, 0.5)',
    transition: {
      duration: 0.3,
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
      duration: 1.2,
      ease: swissEase,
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
