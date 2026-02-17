import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from './providers/ThemeProvider'
import { useMagneticEffect } from '../hooks/useMagneticEffect'

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme()
  const { ref, x, y } = useMagneticEffect(0.3)

  return (
    <motion.button
      ref={ref as any}
      onClick={toggleTheme}
      className="fixed bottom-8 right-8 z-50 p-3.5 rounded-full backdrop-blur-sm bg-paper/80 dark:bg-charcoal-grey/80 border border-parchment/30 dark:border-parchment/20 shadow-lg hover:shadow-xl transition-shadow duration-300"
      style={{
        x: x,
        y: y,
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <motion.div
        initial={false}
        animate={{
          rotate: theme === 'dark' ? 180 : 0,
          scale: theme === 'dark' ? 0.9 : 1,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {theme === 'light' ? (
          <Sun className="w-5 h-5 text-ink" strokeWidth={2} />
        ) : (
          <Moon className="w-5 h-5 text-paper" strokeWidth={2} />
        )}
      </motion.div>
    </motion.button>
  )
}
