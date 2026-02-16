import { Link } from '@tanstack/react-router'

import ParaglideLocaleSwitcher from './LocaleSwitcher.tsx'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 p-4 flex items-center justify-between bg-charcoal/80 backdrop-blur-md text-off-white border-b border-off-white/10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 hover:bg-off-white/10 rounded-lg transition-colors"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
          <h1 className="text-2xl font-bold uppercase tracking-tighter">
            <Link to="/" className="hover:text-electric-blue transition-colors">
              SEKKALA
            </Link>
          </h1>
        </div>
      </header>

      <aside
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-charcoal/55 backdrop-blur-2xl text-off-white z-60 transition-all duration-500 ease-in-out flex flex-col ${
          isOpen
            ? 'opacity-100 translate-x-0 pointer-events-auto'
            : 'opacity-0 -translate-x-full pointer-events-none'
        }`}
      >
        <div className="absolute top-8 right-8">
          <button
            onClick={() => setIsOpen(false)}
            className="p-4 hover:bg-off-white/10 rounded-full transition-colors"
            aria-label="Close menu"
          >
            <X size={32} />
          </button>
        </div>

        <nav
          onClick={() => setIsOpen(false)}
          className="flex-1 flex items-center justify-center px-12 md:px-24"
        >
          <div className="w-full max-w-4xl space-y-6 md:space-y-8">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="block group"
            >
              <div className="relative overflow-hidden">
                <span className="block text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter transition-all duration-300 group-hover:translate-x-4">
                  Home
                </span>
                <div className="h-1 bg-electric-blue transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </div>
            </Link>
          </div>
        </nav>

        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-8 left-8 md:left-12"
        >
          <ParaglideLocaleSwitcher />
        </div>
      </aside>
    </>
  )
}
