
import { motion } from 'motion/react'
import {
  ArrowUpRight,
  ArrowDown,
  Code2,
  BrainCircuit,
  Workflow,
} from 'lucide-react'

const focusAreas = [
  {
    icon: Code2,
    label: 'Software Engineering',
  },
  {
    icon: BrainCircuit,
    label: 'Artificial Intelligence',
  },
  {
    icon: Workflow,
    label: 'Business Automation',
  },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-20"
    >

      {/* Background glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none"
      />

      {/* Background grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,#88888808_1px,transparent_1px),linear-gradient(to_bottom,#88888808_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-6 w-full py-20 md:py-28">

        {/* Availability */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 border border-white/10 rounded-full px-4 py-2 text-xs md:text-sm text-zinc-400 mb-8"
        >
          <span className="relative flex h-2 w-2">

            <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-75 animate-ping motion-reduce:animate-none" />

            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />

          </span>

          Open to opportunities
        </motion.div>

        {/* Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.1,
          }}
          className="text-zinc-400 text-base md:text-xl mb-5"
        >
          Hello, I'm Dinira Pathirana.
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter max-w-6xl"
        >
          Building technology

          <br />

          <span className="bg-gradient-to-r from-blue-400 to-sky-400 bg-clip-text text-transparent">
            that makes a difference.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.4,
          }}
          className="mt-7 md:mt-9 text-base md:text-xl text-zinc-400 max-w-2xl leading-relaxed"
        >
          Software engineering graduate exploring
          artificial intelligence, business automation
          and practical digital solutions to
          real-world challenges.
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.5,
          }}
          className="flex flex-col sm:flex-row gap-4 mt-9"
        >

          <a
            href="#projects"
            className="flex items-center justify-center gap-3 bg-white text-black rounded-full px-7 py-4 font-medium hover:bg-zinc-200 transition-colors"
          >
            Explore my work
            <ArrowUpRight size={19} />
          </a>

          <a
            href="#contact"
            className="flex items-center justify-center border border-white/20 rounded-full px-7 py-4 font-medium hover:bg-white/5 transition-colors"
          >
            Get in touch
          </a>

        </motion.div>

        {/* Focus areas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.7,
            delay: 0.7,
          }}
          className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 mt-14 pt-7"
        >

          {focusAreas.map((area) => {

            const Icon = area.icon

            return (
              <div
                key={area.label}
                className="flex items-center gap-2 text-zinc-400 text-xs md:text-sm"
              >
                <Icon
                  size={17}
                  className="text-blue-400"
                />

                {area.label}
              </div>
            )
          })}

        </motion.div>

        {/* Scroll indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="inline-flex items-center gap-3 text-zinc-500 text-sm mt-10 md:mt-14 hover:text-white transition"
        >
          <ArrowDown size={16} />
          Scroll to explore
        </motion.a>

      </div>
    </section>
  )
}
