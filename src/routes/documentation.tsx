import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import UnderDevelopment from '@/components/UnderDevelopment'
import * as m from '@/paraglide/messages'

export const Route = createFileRoute('/documentation')({
  component: DocumentationPage,
})

function DocumentationPage() {
  return (
    <main className="relative bg-ink min-h-screen py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-parchment/60 hover:text-paper transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            <span
              className="text-sm tracking-wider"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {m.doc_back()}
            </span>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 border-b border-parchment/20 pb-8"
        >
          <h1
            className="text-5xl md:text-7xl font-bold text-paper mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {m.doc_title()}
          </h1>
          <p
            className="text-parchment/60 text-lg max-w-3xl"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {m.doc_description()}
          </p>
        </motion.div>

        {/* Under Development Component */}
        <UnderDevelopment />
      </div>
    </main>
  )
}
