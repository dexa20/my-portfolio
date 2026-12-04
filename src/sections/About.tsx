
import { motion } from 'motion/react'
import {
  UserRound,
  GraduationCap,
  MapPin,
  BrainCircuit,
  ArrowUpRight,
} from 'lucide-react'

export default function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-blue-400 text-sm font-medium tracking-widest uppercase mb-4">
            01 / About Me
          </p>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            A little about me.
          </h2>

          <p className="text-zinc-400 mt-4 text-lg">
            Curiosity, technology and a drive to build
            meaningful solutions.
          </p>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >

          {/* Introduction */}
          <div className="md:col-span-2 rounded-3xl border border-white/10 bg-zinc-900/50 p-8 hover:border-blue-500/30 transition-colors">

            <UserRound
              className="text-blue-400 mb-6"
              size={30}
            />

            <h3 className="text-2xl font-semibold mb-4">
              Who I am
            </h3>

            <p className="text-zinc-400 leading-relaxed text-lg">
              I'm a software engineering graduate with
              a passion for technology, artificial intelligence
              and business innovation.
            </p>

            <p className="text-zinc-400 leading-relaxed mt-4">
              My background spans software development,
              aviation technology and airport operations.
              I'm particularly interested in how technology
              can simplify complex business processes,
              improve efficiency and solve real-world problems.
            </p>

            <a
              href="#experience"
              className="inline-flex items-center gap-2 mt-8 text-blue-400 hover:text-blue-300 transition"
            >
              Explore my journey
              <ArrowUpRight size={18} />
            </a>

          </div>

          {/* Profile photograph */}
          <div className="relative min-h-[320px] rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 group">

            <img
              src="/images/profile.jpg"
              alt="Dinira Pathirana"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

            <div className="absolute bottom-6 left-6">
              <h3 className="text-xl font-semibold">
                Dinira Pathirana
              </h3>
              <p className="text-zinc-300 text-sm mt-1">
                Technology & Innovation
              </p>
            </div>

          </div>

          {/* Education */}
          <div className="rounded-3xl border border-white/10 bg-zinc-900/50 p-8 hover:border-blue-500/30 transition-colors">

            <GraduationCap
              size={30}
              className="text-blue-400 mb-6"
            />

            <h3 className="text-xl font-semibold mb-4">
              Education
            </h3>

            <p className="text-zinc-300">
              BSc (Hons) Software Engineering
            </p>

            <p className="text-zinc-500 text-sm mt-2">
              University of Central Lancashire
            </p>

            <p className="text-4xl font-bold tracking-tight mt-6">
              2:1
            </p>

            <p className="text-zinc-500 text-sm mt-2">
              Upper Second Class Honours
            </p>

          </div>

          {/* Location */}
          <div className="rounded-3xl border border-white/10 bg-zinc-900/50 p-8 hover:border-blue-500/30 transition-colors">

            <MapPin
              size={30}
              className="text-blue-400 mb-6"
            />

            <h3 className="text-xl font-semibold mb-4">
              Based in
            </h3>

            <p className="text-3xl font-bold tracking-tight">
              London, UK
            </p>

            <p className="text-zinc-400 mt-4">
              Originally from Sri Lanka 🇱🇰
            </p>

            <div className="flex items-center gap-2 mt-6 text-sm text-zinc-400">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Open to opportunities
            </div>

          </div>

          {/* Current focus */}
          <div className="rounded-3xl border border-white/10 bg-zinc-900/50 p-8 hover:border-blue-500/30 transition-colors">

            <BrainCircuit
              size={30}
              className="text-blue-400 mb-6"
            />

            <h3 className="text-xl font-semibold mb-4">
              Current focus
            </h3>

            <div className="flex flex-wrap gap-2">

              {[
                'Artificial Intelligence',
                'Business Automation',
                'Software Engineering',
                'Digital Transformation',
                'Technology Consulting',
              ].map((item) => (
                <span
                  key={item}
                  className="px-3 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-sm"
                >
                  {item}
                </span>
              ))}

            </div>

          </div>

        </motion.div>
      </div>
    </section>
  )
}
