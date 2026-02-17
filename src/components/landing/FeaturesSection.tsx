import { motion } from 'framer-motion'
import { Shield, Zap, Users } from 'lucide-react'
import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import * as m from '@/paraglide/messages'

/**
 * FeaturesSection Component - "The Digital Ledger" (Solution Grid)
 * Structured table with animated borders and accordion-style hover reveals
 */
export default function FeaturesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const solutions = [
    {
      id: 'security',
      icon: Shield,
      title: m.features_security_title(),
      feature: m.features_security_feature(),
      description: m.features_security_description(),
      delay: 0,
    },
    {
      id: 'speed',
      icon: Zap,
      title: m.features_speed_title(),
      feature: m.features_speed_feature(),
      description: m.features_speed_description(),
      delay: 0.3,
    },
    {
      id: 'scale',
      icon: Users,
      title: m.features_scale_title(),
      feature: m.features_scale_feature(),
      description: m.features_scale_description(),
      delay: 0.6,
    },
  ]

  return (
    <section ref={ref} className="relative bg-ink py-32 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-4xl md:text-5xl font-semibold text-paper mb-16"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {m.features_header()}
        </motion.h2>

        {/* Solution Rows - Table */}
        <div className="space-y-0">
          {solutions.map((solution, index) => {
            const Icon = solution.icon
            const isHovered = hoveredIndex === index

            return (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{
                  delay: solution.delay,
                  duration: 1.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative border-t border-parchment/20 last:border-b transition-all duration-600"
                style={{
                  borderColor: isHovered
                    ? 'rgba(232, 228, 216, 0.4)'
                    : 'rgba(232, 228, 216, 0.2)',
                }}
              >
                {/* Animated Border Drawing Effect */}
                <motion.div
                  className="absolute top-0 left-0 h-px bg-parchment/40"
                  initial={{ width: 0 }}
                  animate={inView ? { width: '100%' } : { width: 0 }}
                  transition={{
                    delay: solution.delay,
                    duration: 1.5,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                />

                {/* Row Content */}
                <div className="grid grid-cols-[auto_1fr_auto] gap-6 items-center py-8 px-6">
                  {/* Icon */}
                  <div
                    className={`transition-colors duration-600 ${isHovered ? 'text-highlight' : 'text-parchment/60'}`}
                  >
                    <Icon className="w-8 h-8 md:w-10 md:h-10" />
                  </div>

                  {/* Title & Feature */}
                  <div>
                    <h3
                      className="text-2xl md:text-3xl font-semibold text-paper mb-1"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {solution.title}
                    </h3>
                    <p
                      className="text-xs md:text-sm tracking-wider text-parchment/60"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {solution.feature}
                    </p>
                  </div>

                  {/* Expand Indicator */}
                  <div
                    className={`text-parchment/40 transition-transform duration-600 ${isHovered ? 'rotate-180' : ''}`}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>

                {/* Expanded Description (Accordion) */}
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: isHovered ? 'auto' : 0,
                    opacity: isHovered ? 1 : 0,
                  }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-8 pt-0">
                    <motion.div
                      initial={{ y: 20 }}
                      animate={{ y: isHovered ? 0 : 20 }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                    >
                      <p
                        className="text-parchment/80 text-base md:text-lg leading-relaxed mb-6"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {solution.description}
                      </p>

                      {/* Mock Dashboard Screenshot */}
                      <div
                        className="w-full aspect-video bg-charcoal-grey/50 rounded-lg border border-parchment/10 flex items-center justify-center"
                        style={{
                          boxShadow: isHovered
                            ? '0 8px 32px rgba(244, 224, 77, 0.15)'
                            : 'none',
                          transition: 'box-shadow 0.6s ease',
                        }}
                      >
                        <p
                          className="text-parchment/30 text-sm tracking-wider"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          [ DASHBOARD INTERFACE ]
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
