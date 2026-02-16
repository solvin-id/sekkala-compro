import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter } from 'lucide-react'
import { useMagneticEffect } from '@/hooks/useMagneticEffect'

/**
 * FooterSection Component
 * Curtain reveal effect with magnetic email interaction
 */
export default function FooterSection() {
  const { ref: emailRef, x, y } = useMagneticEffect(0.3)

  return (
    <footer className="relative bg-charcoal py-32 px-4 md:px-8">
      <div className="max-w-screen-2xl mx-auto">
        {/* Main Email Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-12 gap-4 mb-24"
        >
          <div className="col-span-12 md:col-span-8">
            <motion.div
              // @ts-ignore
              ref={emailRef}
              style={{ x, y }}
              data-magnetic="true"
              className="relative group cursor-pointer"
            >
              <a
                href="mailto:hello@sekkala.com"
                className="text-5xl md:text-7xl lg:text-8xl font-bold text-off-white hover:text-electric-blue transition-colors duration-300 break-all"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                hello@sekkala.com
              </a>
              <div className="absolute -bottom-2 left-0 w-0 h-1 bg-electric-blue group-hover:w-full transition-all duration-500" />
            </motion.div>

            <p className="mt-8 text-off-white/60 text-lg max-w-2xl">
              Ready to transform your examination process? Let's talk about how
              Sekkala can provide the security, efficiency, and insights your
              institution needs.
            </p>
          </div>

          {/* Social Links */}
          <div className="col-span-12 md:col-span-4 flex md:flex-col gap-6 md:items-end">
            {[
              { icon: Github, href: 'https://github.com', label: 'GitHub' },
              {
                icon: Linkedin,
                href: 'https://linkedin.com',
                label: 'LinkedIn',
              },
              { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, color: '#00d4ff' }}
                whileTap={{ scale: 0.95 }}
                className="text-off-white/60 hover:text-electric-blue transition-colors duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-8 h-8" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="border-t border-off-white/10 pt-12">
          <div className="grid grid-cols-12 gap-4">
            {/* Copyright */}
            <div className="col-span-12 md:col-span-6">
              <p className="text-off-white/40 text-sm">
                © {new Date().getFullYear()} Sekkala. All rights reserved.
              </p>
              <p className="text-off-white/40 text-sm mt-2">
                Built with precision and care.
              </p>
            </div>

            {/* Links */}
            <div className="col-span-12 md:col-span-6 md:text-right">
              <nav className="flex flex-col md:flex-row md:justify-end gap-4">
                {['Privacy Policy', 'Terms of Service', 'Documentation'].map(
                  (link) => (
                    <a
                      key={link}
                      href="#"
                      className="text-off-white/60 hover:text-off-white text-sm uppercase tracking-wider transition-colors duration-300"
                    >
                      {link}
                    </a>
                  ),
                )}
              </nav>
            </div>
          </div>
        </div>

        {/* Brand Mark */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-24 text-center"
        >
          <h3 className="text-9xl md:text-[12rem] font-bold text-off-white/5 select-none pointer-events-none">
            SEKKALA
          </h3>
        </motion.div>
      </div>
    </footer>
  )
}
