import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import * as m from '@/paraglide/messages'

/**
 * TechStackSection Component - "The Syllabus" (Features Timeline)
 * Sticky Roman numerals with scrolling feature descriptions
 * Creates textbook chapter-flipping effect
 */
export default function TechStackSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Map scroll progress to active feature (0-33% = I, 33-66% = II, 66-100% = III)
  const activeFeature = useTransform(scrollYProgress, (progress) => {
    if (progress < 0.33) return 0
    if (progress < 0.66) return 1
    return 2
  })

  const features = [
    {
      numeral: 'I.',
      title: m.techstack_creation_title(),
      description: m.techstack_creation_description(),
      details: m.techstack_creation_details(),
    },
    {
      numeral: 'II.',
      title: m.techstack_distribution_title(),
      description: m.techstack_distribution_description(),
      details: m.techstack_distribution_details(),
    },
    {
      numeral: 'III.',
      title: m.techstack_analysis_title(),
      description: m.techstack_analysis_description(),
      details: m.techstack_analysis_details(),
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative bg-ink"
      style={{ minHeight: '300vh' }}
    >
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          {/* Left: Sticky Roman Numerals */}
          <div className="flex items-center justify-center md:justify-end">
            <div>
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-center transition-opacity duration-1200"
                  style={{
                    opacity: useTransform(scrollYProgress, (progress) => {
                      const active =
                        progress < 0.33 ? 0 : progress < 0.66 ? 1 : 2
                      return active === index ? 1 : 0
                    }),
                  }}
                >
                  <h2
                    className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-semibold leading-none text-paper select-none"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {feature.numeral}
                  </h2>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Scrolling Descriptions */}
          <div className="relative h-full flex items-center py-8 md:py-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="absolute inset-0 flex flex-col justify-center px-4 md:px-0 py-8 md:py-12"
                style={{
                  opacity: useTransform(scrollYProgress, (progress) => {
                    const active = progress < 0.33 ? 0 : progress < 0.66 ? 1 : 2
                    return active === index ? 1 : 0
                  }),
                  pointerEvents: useTransform(scrollYProgress, (progress) => {
                    const active = progress < 0.33 ? 0 : progress < 0.66 ? 1 : 2
                    return active === index ? 'auto' : 'none'
                  }) as any,
                }}
              >
                <div className="max-h-full space-y-6">
                  <div>
                    <h3
                      className="text-3xl md:text-4xl lg:text-5xl font-semibold text-paper mb-2"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-highlight/80 text-xs md:text-sm lg:text-base tracking-wide"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {feature.description}
                    </p>
                  </div>

                  <p
                    className="text-parchment/70 text-sm md:text-base lg:text-lg leading-relaxed"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {feature.details}
                  </p>

                  {/* Mock Feature Video Placeholder */}
                  <motion.div
                    className="w-full aspect-video bg-charcoal-grey/50 rounded-lg border border-parchment/10 flex items-center justify-center"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.6 }}
                  >
                    <p
                      className="text-parchment/30 text-xs tracking-wider"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {m.techstack_placeholder()}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
