import { motion, useScroll, useTransform } from 'framer-motion'
import { Github, Linkedin, Twitter } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import * as m from '@/paraglide/messages'

/**
 * FooterSection Component - "The Signature"
 * Email capture with academic footnotes and stamp seal effect
 */
export default function FooterSection() {
  const [email, setEmail] = useState('')
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  })

  // Stamp animation triggers when near bottom (90%+)
  const stampOpacity = useTransform(scrollYProgress, [0, 0.9, 1], [0, 0, 1])
  const stampY = useTransform(scrollYProgress, [0.9, 1], [-200, 0])
  const stampRotate = useTransform(scrollYProgress, [0.9, 1], [-45, 0])
  const stampScale = useTransform(scrollYProgress, [0.9, 1], [0, 1])

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com',
      label: m.footer_social_github(),
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com',
      label: m.footer_social_linkedin(),
    },
    {
      icon: Twitter,
      href: 'https://twitter.com',
      label: m.footer_social_twitter(),
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Email submitted:', email)
    // Implement email capture logic
  }

  return (
    <footer
      ref={sectionRef}
      className="relative bg-ink py-32 px-4 md:px-8 min-h-screen flex flex-col justify-center"
    >
      <div className="max-w-4xl mx-auto w-full">
        {/* Email Capture Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-16"
        >
          <form onSubmit={handleSubmit} className="relative group">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={m.footer_email_placeholder()}
              className="w-full bg-transparent border-0 border-b-2 border-parchment/30 text-2xl md:text-4xl text-paper placeholder:text-parchment/40 py-4 focus:outline-none focus:border-highlight transition-colors duration-600"
              style={{ fontFamily: 'var(--font-mono)' }}
              required
            />
            <motion.button
              type="submit"
              className="absolute right-0 bottom-4 text-parchment/60 hover:text-highlight transition-colors duration-600"
              whileHover={{ x: 5 }}
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span className="text-sm tracking-wider">
                {m.footer_submit()}
              </span>
            </motion.button>
          </form>

          <p
            className="mt-6 text-parchment/60 text-sm md:text-base"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {m.footer_description()}
          </p>
        </motion.div>

        {/* Social Links - Academic Footnote Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.3,
            duration: 1.2,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="flex flex-wrap gap-8 mb-24"
        >
          {socialLinks.map((social) => {
            const Icon = social.icon
            return (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-parchment/60 hover:text-paper transition-colors duration-600 group"
                whileHover={{ x: 5 }}
              >
                <Icon className="w-4 h-4" />
                <span
                  className="text-xs tracking-wider border-b border-transparent group-hover:border-highlight transition-colors duration-600"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {social.label}
                </span>
              </motion.a>
            )
          })}
        </motion.div>

        {/* Legal / Additional Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1.2 }}
          className="border-t border-parchment/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <p
            className="text-parchment/40 text-xs"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {m.footer_copyright({ year: new Date().getFullYear() })}
          </p>
          <div className="flex gap-6">
            <Link
              to="/privacy"
              className="text-parchment/40 hover:text-parchment/70 text-xs tracking-wider transition-colors duration-600"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {m.footer_link_privacy()}
            </Link>
            <Link
              to="/terms"
              className="text-parchment/40 hover:text-parchment/70 text-xs tracking-wider transition-colors duration-600"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {m.footer_link_terms()}
            </Link>
            <Link
              to="/documentation"
              className="text-parchment/40 hover:text-parchment/70 text-xs tracking-wider transition-colors duration-600"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {m.footer_link_documentation()}
            </Link>
          </div>
        </motion.div>

        {/* Brand Watermark */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.05 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1.5 }}
          className="mt-24 text-center pointer-events-none select-none"
        >
          <h3
            className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-bold text-paper leading-none"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {m.footer_watermark()}
          </h3>
        </motion.div>
      </div>

      {/* Stamp Seal - Appears at Bottom */}
      <motion.div
        className="fixed bottom-[10%] right-[10%] pointer-events-none"
        style={{
          opacity: stampOpacity,
          y: stampY,
          rotate: stampRotate,
          scale: stampScale,
        }}
      >
        <motion.div
          className="relative w-32 h-32 md:w-40 md:h-40"
          animate={{
            x: [0, -2, 2, -2, 2, 0],
          }}
          transition={{
            duration: 0.3,
            delay: 0.6,
            ease: 'easeInOut',
          }}
        >
          {/* Outer Circle */}
          <div className="absolute inset-0 border-4 border-correction rounded-full flex items-center justify-center opacity-70">
            {/* Inner Content */}
            <div className="text-center">
              <p
                className="text-xs md:text-sm font-bold tracking-widest text-correction"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {m.footer_stamp_sekkala()}
              </p>
              <p
                className="text-[10px] md:text-xs tracking-widest text-correction mt-1"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {m.footer_stamp_approved()}
              </p>
              <div className="w-12 h-px bg-correction mx-auto my-2" />
              <p
                className="text-[8px] md:text-[10px] tracking-wider text-correction/80"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {m.footer_stamp_est()}
              </p>
            </div>
          </div>

          {/* Stamp "Impact" Effect */}
          <motion.div
            className="absolute inset-0 border-4 border-correction rounded-full"
            initial={{ scale: 1, opacity: 0 }}
            animate={{ scale: 1.3, opacity: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.6,
            }}
          />
        </motion.div>
      </motion.div>
    </footer>
  )
}
