
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-navbar fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-[#09090b]/80 backdrop-blur-xl">

      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold tracking-tighter"
        >
          DP<span className="text-blue-500">.</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-6">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}

        </div>

        {/* Right-hand controls */}
        <div className="flex items-center gap-3">

          <ThemeToggle />

          <a
            href="#contact"
            className="primary-button hidden lg:flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-zinc-200 transition"
          >
            Let's Talk
            <ArrowUpRight size={16} />
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X /> : <Menu />}
          </button>

        </div>

      </nav>

      {/* Mobile navigation */}
      {isOpen && (
        <div className="mobile-navigation lg:hidden flex flex-col gap-6 px-6 py-6 border-t border-white/10 bg-[#09090b]">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}

        </div>
      )}

    </header>
  )
}
