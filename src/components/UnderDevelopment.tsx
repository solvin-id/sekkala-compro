import { motion } from 'framer-motion'
import { Wrench, Clock } from 'lucide-react'
import * as m from '@/paraglide/messages'

/**
 * UnderDevelopment Component
 * Reusable component for pages/sections that are under construction
 * Maintains the academic dark theme aesthetic
 */
export default function UnderDevelopment() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center py-24 px-4"
    >
      {/* Stamp-like Border */}
      <div className="relative max-w-2xl w-full border-4 border-dashed border-parchment/30 rounded-lg p-12 bg-ink/50">
        {/* Corner Decorations */}
        <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-parchment/40" />
        <div className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-parchment/40" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-parchment/40" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-parchment/40" />

        {/* Icon */}
        <motion.div
          initial={{ rotate: -10 }}
          animate={{ rotate: 10 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
          className="flex justify-center mb-6"
        >
          <div className="relative">
            <Wrench className="w-16 h-16 text-highlight" />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -top-2 -right-2"
            >
              <Clock className="w-6 h-6 text-correction" />
            </motion.div>
          </div>
        </motion.div>

        {/* Title */}
        <h2
          className="text-4xl md:text-5xl font-bold text-paper text-center mb-4"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {m.underdev_title()}
        </h2>

        {/* Subtitle */}
        <p
          className="text-parchment/70 text-center text-lg mb-6"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          {m.underdev_subtitle()}
        </p>

        {/* Status Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-parchment/30 rounded-full bg-ink/30">
            <div className="w-2 h-2 bg-highlight rounded-full animate-pulse" />
            <span
              className="text-xs tracking-wider text-parchment/60 uppercase"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {m.underdev_badge()}
            </span>
          </div>
        </div>

        {/* Academic Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8 text-center text-xs text-parchment/40 italic"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {m.underdev_note()}
        </motion.p>
      </div>
    </motion.div>
  )
}
