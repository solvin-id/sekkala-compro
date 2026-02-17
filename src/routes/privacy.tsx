import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import * as m from '@/paraglide/messages'

export const Route = createFileRoute('/privacy')({
  component: PrivacyPage,
})

function PrivacyPage() {
  return (
    <main className="relative bg-ink min-h-screen py-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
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
              {m.privacy_back()}
            </span>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 border-b border-parchment/20 pb-8"
        >
          <h1
            className="text-5xl md:text-7xl font-bold text-paper mb-4"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {m.privacy_title()}
          </h1>
          <p
            className="text-parchment/60 text-sm"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {m.privacy_effective()}
          </p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="prose prose-invert prose-lg max-w-none"
        >
          <Section title={m.privacy_section_1_title()}>
            <p>{m.privacy_section_1_intro()}</p>
            <ul>
              <li>{m.privacy_section_1_item_1()}</li>
              <li>{m.privacy_section_1_item_2()}</li>
              <li>{m.privacy_section_1_item_3()}</li>
              <li>{m.privacy_section_1_item_4()}</li>
              <li>{m.privacy_section_1_item_5()}</li>
            </ul>
          </Section>

          <Section title={m.privacy_section_2_title()}>
            <p>{m.privacy_section_2_intro()}</p>
            <ul>
              <li>{m.privacy_section_2_item_1()}</li>
              <li>{m.privacy_section_2_item_2()}</li>
              <li>{m.privacy_section_2_item_3()}</li>
              <li>{m.privacy_section_2_item_4()}</li>
              <li>{m.privacy_section_2_item_5()}</li>
            </ul>
          </Section>

          <Section title={m.privacy_section_3_title()}>
            <p>{m.privacy_section_3_intro()}</p>
            <ul>
              <li>{m.privacy_section_3_item_1()}</li>
              <li>{m.privacy_section_3_item_2()}</li>
              <li>{m.privacy_section_3_item_3()}</li>
              <li>{m.privacy_section_3_item_4()}</li>
              <li>{m.privacy_section_3_item_5()}</li>
            </ul>
          </Section>

          <Section title={m.privacy_section_4_title()}>
            <p>{m.privacy_section_4_intro()}</p>
            <ul>
              <li>{m.privacy_section_4_item_1()}</li>
              <li>{m.privacy_section_4_item_2()}</li>
              <li>{m.privacy_section_4_item_3()}</li>
              <li>{m.privacy_section_4_item_4()}</li>
              <li>{m.privacy_section_4_item_5()}</li>
            </ul>
          </Section>

          <Section title={m.privacy_section_5_title()}>
            <p>{m.privacy_section_5_intro()}</p>
            <ul>
              <li>{m.privacy_section_5_item_1()}</li>
              <li>{m.privacy_section_5_item_2()}</li>
              <li>{m.privacy_section_5_item_3()}</li>
              <li>{m.privacy_section_5_item_4()}</li>
            </ul>
          </Section>

          <Section title={m.privacy_section_6_title()}>
            <p>{m.privacy_section_6_intro()}</p>
            <ul>
              <li>{m.privacy_section_6_item_1()}</li>
              <li>{m.privacy_section_6_item_2()}</li>
              <li>{m.privacy_section_6_item_3()}</li>
              <li>{m.privacy_section_6_item_4()}</li>
            </ul>
          </Section>

          <Section title={m.privacy_section_7_title()}>
            <p>{m.privacy_section_7_intro()}</p>
            <ul>
              <li>{m.privacy_section_7_item_1()}</li>
              <li>{m.privacy_section_7_item_2()}</li>
              <li>{m.privacy_section_7_item_3()}</li>
              <li>{m.privacy_section_7_item_4()}</li>
            </ul>
          </Section>

          <Section title={m.privacy_section_8_title()}>
            <p>{m.privacy_section_8_intro()}</p>
          </Section>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-parchment/10"
        >
          <p
            className="text-parchment/40 text-xs text-center"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {m.privacy_footer()}
          </p>
        </motion.div>
      </div>
    </main>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mb-12">
      <h2
        className="text-2xl md:text-3xl font-semibold text-paper mb-4 tracking-wide"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        {title}
      </h2>
      <div
        className="text-parchment/80 leading-relaxed space-y-4"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        {children}
      </div>
    </section>
  )
}
