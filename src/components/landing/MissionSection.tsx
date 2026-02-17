import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'react-intersection-observer'
import * as m from '@/paraglide/messages'

/**
 * MissionSection Component - "The Red Pen" (Problem Statement)
 * Highlights pain points with virtual highlighter effect that follows scroll
 * with floating crumpled paper parallax in background
 */
export default function MissionSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Parallax for background crumpled paper elements (opposite direction)
  const paper1Y = useTransform(scrollYProgress, [0, 1], ['10%', '-30%'])
  const paper2Y = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const paper3Y = useTransform(scrollYProgress, [0, 1], ['-10%', '-20%'])

  // Track which sentence is currently in view for highlighting
  const { ref: sentence1Ref, inView: sentence1InView } = useInView({
    threshold: 0.6,
  })
  const { ref: sentence2Ref, inView: sentence2InView } = useInView({
    threshold: 0.6,
  })
  const { ref: sentence3Ref, inView: sentence3InView } = useInView({
    threshold: 0.6,
  })

  const painPoints = [
    {
      ref: sentence1Ref,
      inView: sentence1InView,
      text: m.mission_pain_1(),
    },
    {
      ref: sentence2Ref,
      inView: sentence2InView,
      text: m.mission_pain_2(),
    },
    {
      ref: sentence3Ref,
      inView: sentence3InView,
      text: m.mission_pain_3(),
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center bg-ink py-32 px-4 md:px-8 overflow-hidden"
    >
      {/* Floating Crumpled Paper Background (Parallax) */}
      <motion.div
        className="absolute top-[10%] left-[10%] w-32 h-32 opacity-5 pointer-events-none"
        style={{ y: paper1Y }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-parchment">
          <path
            d="M20,30 Q30,20 40,25 T60,30 Q70,25 80,35 L75,70 Q70,80 60,75 T40,70 Q30,75 20,70 Z"
            fill="currentColor"
            opacity="0.3"
          />
        </svg>
      </motion.div>

      <motion.div
        className="absolute top-[60%] right-[5%] w-40 h-40 opacity-5 pointer-events-none"
        style={{ y: paper2Y }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-parchment">
          <path
            d="M15,25 Q25,15 35,20 T55,25 Q65,20 75,30 L70,75 Q65,85 55,80 T35,75 Q25,80 15,75 Z"
            fill="currentColor"
            opacity="0.3"
          />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-[20%] left-[70%] w-24 h-24 opacity-5 pointer-events-none"
        style={{ y: paper3Y }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-parchment">
          <path
            d="M25,35 Q35,25 45,30 T65,35 Q75,30 85,40 L80,75 Q75,85 65,80 T45,75 Q35,80 25,75 Z"
            fill="currentColor"
            opacity="0.3"
          />
        </svg>
      </motion.div>

      {/* Main Content - Pain Points */}
      <div className="max-w-3xl mx-auto relative z-10 space-y-16">
        {painPoints.map((point, index) => (
          <motion.div
            key={index}
            ref={point.ref}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: '-20%' }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            {/* Highlighter Background */}
            <motion.div
              className="absolute inset-0 -mx-4 bg-highlight/20"
              initial={{ width: 0 }}
              animate={{
                width: point.inView ? '100%' : 0,
              }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />

            {/* Text */}
            <p
              className={`relative text-2xl md:text-3xl lg:text-4xl leading-relaxed transition-colors duration-800 ${
                point.inView ? 'text-paper' : 'text-charcoal-grey'
              }`}
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {point.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
