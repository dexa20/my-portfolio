
import { motion } from 'motion/react'
import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Code2,
  Mail,
} from 'lucide-react'

import { contactInfo } from '../data/contact'

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#09090b] overflow-hidden">

      {/* Decorative background */}
      <div className="absolute -bottom-52 left-0 w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">

          {/* Personal branding */}
          <div className="lg:col-span-2">

            <a
              href="#home"
              className="inline-block text-4xl font-bold tracking-tighter"
            >
              DP<span className="text-blue-500">.</span>
            </a>

            <h3 className="text-xl font-semibold mt-5">
              {contactInfo.name}
            </h3>

            <p className="text-zinc-400 max-w-md leading-relaxed mt-4">
              Exploring the intersection of software engineering,
              artificial intelligence and business automation
              to build meaningful digital solutions.
            </p>

            {/* Availability status */}
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 mt-6">

              <span className="relative flex h-2 w-2">

                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />

                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />

              </span>

              <span className="text-sm text-zinc-400">
                {contactInfo.availability}
              </span>

            </div>

          </div>

          {/* Navigation links */}
          <div>

            <h4 className="font-semibold text-white mb-6">
              Quick navigation
            </h4>

            <nav aria-label="Footer navigation">
              <ul className="space-y-3">

                {footerLinks.map((link) => (
                  <li key={link.name}>

                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-blue-400 transition-colors"
                    >
                      {link.name}

                      <ArrowUpRight
                        size={13}
                        className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                      />

                    </a>

                  </li>
                ))}

              </ul>
            </nav>

          </div>

          {/* Contact details */}
          <div className="min-w-0">

            <h4 className="font-semibold text-white mb-6">
              Get in touch
            </h4>

            <div className="space-y-5">

              <div className="flex items-start gap-3">

                <MapPin
                  size={18}
                  className="text-blue-400 shrink-0"
                />

                <span className="text-sm text-zinc-400">
                  {contactInfo.location}
                </span>

              </div>

              <div className="flex items-start gap-3">

                <Mail
                  size={18}
                  className="text-blue-400 shrink-0"
                />

                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-sm text-zinc-400 hover:text-blue-400 transition break-all"
                >
                  {contactInfo.email}
                </a>

              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition"
              >
                Let's start a conversation
                <ArrowUpRight size={16} />
              </a>

            </div>

          </div>

        </div>

        {/* Bottom footer */}
        <div className="border-t border-white/10 py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

          <div>

            <p className="text-sm text-zinc-400">
              © {currentYear} {contactInfo.name}.
              All rights reserved.
            </p>

            <div className="flex items-center gap-2 text-xs text-zinc-500 mt-2">

              <Code2 size={15} />

              Designed & built with React and TypeScript.

            </div>

          </div>

          {/* Back to top button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={scrollToTop}
            className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-300 hover:border-blue-500/40 hover:text-white transition-colors cursor-pointer"
          >
            Back to top

            <ArrowUp
              size={17}
              className="text-blue-400 group-hover:-translate-y-1 transition-transform"
            />

          </motion.button>

        </div>

      </div>
    </footer>
  )
}
