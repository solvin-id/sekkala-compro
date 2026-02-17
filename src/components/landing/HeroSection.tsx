import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  Variants,
} from 'framer-motion'
import { useRef } from 'react'
import * as m from '@/paraglide/messages'

/**
 * HeroSection Component - "The Title Page"
 * Dark Academia aesthetic: The cover of a prestigious exam paper
 * with ink bleed animation and scroll-based dissolution effect
 */
export default function HeroSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Scroll exit effect: blur and dissolve like ink soaking into paper
  const blurValue = useTransform(scrollYProgress, [0, 0.5], [0, 20])
  const blur = useMotionTemplate`blur(${blurValue}px)`
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3])

  // Ink bleed animation: Characters appear with typewriter effect and blur
  const titleVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.02,
      },
    },
  }

  const letterVariants: Variants = {
    hidden: { opacity: 0, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 1.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const title = m.hero_title()
  const subtitle = m.hero_subtitle()

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink"
    >
      {/* Main Content */}
      <motion.div
        className="relative z-10 text-center px-4"
        style={{
          filter: blur,
          opacity,
        }}
      >
        {/* Main Title - "The Exam Cover" */}
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={titleVariants}
          className="text-[20vw] md:text-[12vw] lg:text-[10vw] font-semibold leading-none tracking-tighter text-paper"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              variants={letterVariants}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle - "The Classification" */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.2,
            duration: 1.2,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-8 text-parchment/80 text-xs md:text-sm lg:text-base tracking-[0.3em] uppercase"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {subtitle}
        </motion.p>

        {/* Academic Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 1.8,
            duration: 1.2,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-12 inline-flex items-center gap-2 px-4 py-2 border border-parchment/20 rounded-full"
        >
          <span
            className="text-xs tracking-wider text-parchment/60"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            DIGITALLY CERTIFIED
          </span>
        </motion.div>

        {/* Demo Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 2.2,
            duration: 1.2,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-8"
        >
          <a
            href="https://sekkala-app.solvin.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-highlight text-ink font-semibold rounded-md hover:bg-highlight/90 transition-all duration-300 hover:scale-105"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span className="tracking-wider">TRY THE DEMO</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              →
            </motion.span>
          </a>
        </motion.div>
      </motion.div>

      {/* Rotating Stamp Badge - Corner */}
      <motion.div
        initial={{ opacity: 0, rotate: -45, scale: 0 }}
        animate={{ opacity: 0.15, rotate: 0, scale: 1 }}
        transition={{
          delay: 2.5,
          duration: 1.5,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
        className="absolute top-8 right-8 md:top-16 md:right-16 pointer-events-none"
      >
        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-correction flex items-center justify-center animate-[spin_20s_linear_infinite]">
          <div className="text-center">
            <p
              className="text-[8px] md:text-[10px] font-bold tracking-wider text-correction"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              VERIFIED
            </p>
            <p
              className="text-[6px] md:text-[8px] tracking-widest text-correction/80"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              ARCHITECTURE
            </p>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator - Academic Style */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span
          className="text-parchment/40 text-[10px] uppercase tracking-[0.3em]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Continue Reading
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-linear-to-b from-parchment/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}
