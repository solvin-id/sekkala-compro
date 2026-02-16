import { motion } from 'framer-motion'

/**
 * TechStackSection Component
 * Infinite marquee of tech logos and vertical scrolling services list
 */
export default function TechStackSection() {
  const techStack = [
    'React',
    'TypeScript',
    'TailwindCSS',
    'Vite',
    'TanStack',
    'Nitro',
    'PostgreSQL',
    'Redis',
  ]

  const services = [
    'Digital Exams',
    'Identity Verification',
    'Analytics Dashboard',
    'Automated Grading',
    'Real-time Proctoring',
    'Question Bank Management',
  ]

  return (
    <section className="relative bg-charcoal py-32 overflow-hidden">
      {/* Section Title */}
      <div className="px-4 md:px-8 mb-16">
        <h2 className="text-5xl md:text-6xl font-bold text-off-white">
          Built with Modern Technology
        </h2>
      </div>

      {/* Horizontal Marquee */}
      <div className="relative mb-24 overflow-hidden">
        <div className="flex">
          <motion.div
            className="flex gap-16 pr-16"
            animate={{ x: '-50%' }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {/* Duplicate array for seamless loop */}
            {[...techStack, ...techStack].map((tech, i) => (
              <div
                key={`${tech}-${i}`}
                className="flex-shrink-0 text-6xl md:text-8xl font-bold text-off-white/20 uppercase tracking-tighter select-none hover:text-electric-blue/50 transition-colors duration-300"
                style={{
                  fontFamily: 'var(--font-display)',
                  filter: 'grayscale(1)',
                }}
              >
                {tech}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Services List (Vertical Scroll) */}
      <div className="px-4 md:px-8">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-bold text-off-white mb-8">
              Our Services
            </h3>
            <motion.div
              className="space-y-6"
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              {services.map((service, i) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="group relative py-4 border-b border-off-white/10 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl md:text-2xl font-mono text-off-white uppercase tracking-wider group-hover:text-electric-blue transition-colors duration-300">
                      {service}
                    </span>
                    <span className="text-sm text-off-white/40 group-hover:text-off-white/70 transition-colors duration-300">
                      →
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-md aspect-square"
            >
              <div className="absolute inset-0 border border-electric-blue/20 rounded-full" />
              <div className="absolute inset-8 border border-electric-blue/30 rounded-full" />
              <div className="absolute inset-16 border border-electric-blue/40 rounded-full" />
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-center text-off-white/60 text-lg font-mono">
                  SECURE
                  <br />
                  <span className="text-electric-blue text-3xl font-bold">
                    SCALABLE
                  </span>
                  <br />
                  RELIABLE
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
