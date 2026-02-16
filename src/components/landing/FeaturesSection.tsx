import { motion } from 'framer-motion'
import { Lock, Activity, BarChart } from 'lucide-react'
import { type FeatureCard } from '@/types/landing.types'

/**
 * FeaturesSection Component
 * Horizontal scrolling feature cards with CSS scroll-snap
 */
export default function FeaturesSection() {
  const features: FeatureCard[] = [
    {
      id: 'security',
      icon: <Lock className="w-16 h-16" />,
      title: 'End-to-End Encryption',
      description:
        'Military-grade cryptography ensures every exam response remains confidential from submission to grading.',
      number: '01',
      accentColor: 'blue',
    },
    {
      id: 'realtime',
      icon: <Activity className="w-16 h-16" />,
      title: 'Live Monitoring',
      description:
        'Track exam progress across all participants in real-time with instant anomaly detection and proctor alerts.',
      number: '02',
      accentColor: 'blue',
    },
    {
      id: 'analytics',
      icon: <BarChart className="w-16 h-16" />,
      title: 'Instant Results',
      description:
        'Automated grading with advanced analytics provides immediate insights into student performance and trends.',
      number: '03',
      accentColor: 'blue',
    },
  ]

  return (
    <section className="relative bg-charcoal py-32">
      <div className="px-4 md:px-8 mb-12">
        <h2 className="text-5xl md:text-6xl font-bold text-off-white">
          Features
        </h2>
      </div>

      {/* Horizontal scroll container */}
      <div
        className="flex overflow-x-auto gap-8 px-4 md:px-8 pb-8 snap-x snap-mandatory scrollbar-hide"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={feature.id}
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className="group relative flex-shrink-0 w-[85vw] md:w-[70vw] lg:w-[50vw] h-[70vh] snap-center"
          >
            <div className="relative h-full bg-charcoal border border-off-white/10 rounded-2xl p-8 md:p-16 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:border-electric-blue/50">
              {/* Large number badge (cropped) */}
              <div className="absolute -top-8 -right-8 text-[20rem] font-bold text-off-white/5 select-none pointer-events-none">
                {feature.number}
              </div>

              {/* Content */}
              <div className="relative z-10">
                <div className="text-electric-blue mb-6">{feature.icon}</div>
                <h3 className="text-4xl md:text-5xl font-bold text-off-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-off-white/70 text-lg leading-relaxed max-w-md">
                  {feature.description}
                </p>
              </div>

              {/* Grid glow effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 to-transparent" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Scroll hint */}
      <div className="mt-8 px-4 md:px-8 text-center">
        <p className="text-off-white/40 text-sm uppercase tracking-wider">
          Scroll horizontally to explore →
        </p>
      </div>
    </section>
  )
}
