import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { heroTextVariants } from '@/lib/animations'

/**
 * HeroSection Component
 * Massive typography with slide-up animations and parallax scroll effect
 */
export default function HeroSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Parallax effect for text spreading apart
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0])

  const words = ['PRECISION', 'EXAM', 'SYSTEM']

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal"
    >
      {/* Hero Text */}
      <motion.div className="relative z-10 px-4 md:px-8" style={{ y, opacity }}>
        <div className="max-w-screen-2xl mx-auto">
          {words.map((word, i) => (
            <motion.h1
              key={word}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={heroTextVariants}
              className="text-[18vw] md:text-[12vw] font-bold leading-[0.85] tracking-tighter text-off-white"
              style={{
                fontFamily: 'var(--font-display)',
                WebkitTextStroke: i === 1 ? '2px currentColor' : 'none',
                WebkitTextFillColor: i === 1 ? 'transparent' : 'currentColor',
              }}
            >
              {word}
            </motion.h1>
          ))}
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-8 text-off-white/70 text-lg md:text-xl max-w-2xl"
        >
          Revolutionizing educational assessment with cryptographic security and
          real-time analytics.
        </motion.p>
      </motion.div>

      {/* Dashboard Screenshot (Parallax) */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90vw] md:w-[70vw] pointer-events-none"
        style={{
          y: useTransform(scrollYProgress, [0, 1], ['20%', '-20%']),
          opacity: useTransform(scrollYProgress, [0, 0.3, 0.7], [0, 1, 0]),
        }}
      >
        <div
          className="relative aspect-video bg-off-white/5 rounded-t-2xl overflow-hidden"
          style={{
            transform: 'perspective(1000px) rotateX(15deg) scale(0.85)',
            filter: 'grayscale(1) contrast(1.2)',
          }}
        >
          {/* Placeholder for dashboard image */}
          <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-off-white/30 text-2xl font-bold">
              DASHBOARD PREVIEW
            </p>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-off-white/50 text-sm uppercase tracking-wider">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 border-2 border-off-white/30 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-off-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
