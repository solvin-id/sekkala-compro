import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

/**
 * MissionSection Component
 * Typography-heavy section with scrub-to-reveal opacity effect
 */
export default function MissionSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Opacity increases as section enters viewport center
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 1, 0.8])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center bg-charcoal py-32 px-4 md:px-8"
    >
      <div className="max-w-screen-2xl mx-auto grid grid-cols-12 gap-4">
        {/* Asymmetric offset - starts at column 3 */}
        <motion.div
          className="col-span-12 md:col-start-3 md:col-span-8"
          style={{ opacity }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-off-white">
            Sekkala redefines examination integrity through{' '}
            <span className="text-electric-blue">
              distributed security protocols
            </span>
            . Every answer sealed. Every timestamp cryptographic.{' '}
            <span className="inline-block">
              Zero compromise between convenience and trust.
            </span>
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-12 flex gap-8 text-off-white/60"
          >
            <div>
              <div className="text-4xl font-bold text-electric-blue">99.9%</div>
              <div className="mt-2 text-sm uppercase tracking-wider">
                Uptime
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-electric-blue">
                256-bit
              </div>
              <div className="mt-2 text-sm uppercase tracking-wider">
                Encryption
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-electric-blue">
                Real-time
              </div>
              <div className="mt-2 text-sm uppercase tracking-wider">
                Monitoring
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
