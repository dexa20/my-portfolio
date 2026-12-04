
import { motion } from 'motion/react'
import {
  Monitor,
  Server,
  BrainCircuit,
  Database,
  Cloud,
  Terminal,
  Sparkles,
} from 'lucide-react'

import { skillCategories } from '../data/skills'

const icons = {
  monitor: Monitor,
  server: Server,
  brain: BrainCircuit,
  database: Database,
  cloud: Cloud,
  terminal: Terminal,
}

export default function Skills() {
  return (
    <section
      id="skills"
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
            04 / Technical Expertise
          </p>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            My technology stack.
          </h2>

          <p className="text-zinc-400 text-lg mt-4 max-w-2xl">
            The technologies, frameworks and tools I have
            worked with throughout my academic journey,
            professional experience and personal projects.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          {skillCategories.map((category, index) => {

            const Icon =
              icons[category.icon as keyof typeof icons]
              || Terminal

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 p-7 hover:border-blue-500/40 transition-colors duration-300"
              >

                {/* Background glow */}
                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-blue-600/10 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative">

                  {/* Category icon */}
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6">

                    <Icon
                      size={26}
                      className="text-blue-400"
                      strokeWidth={1.7}
                    />

                  </div>

                  {/* Category title */}
                  <h3 className="text-xl font-semibold tracking-tight">
                    {category.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-zinc-500 leading-relaxed mt-3">
                    {category.description}
                  </p>

                  {/* Individual skills */}
                  <div className="flex flex-wrap gap-2 mt-6">

                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-zinc-300 hover:text-blue-300 hover:border-blue-500/30 hover:bg-blue-500/10 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}

                  </div>

                </div>

              </motion.article>
            )
          })}

        </div>

        {/* Continuous learning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-500/10 to-transparent p-7 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6"
        >

          <div className="w-14 h-14 shrink-0 rounded-2xl bg-blue-500/10 flex items-center justify-center">
            <Sparkles
              size={28}
              className="text-blue-400"
            />
          </div>

          <div>

            <h3 className="text-xl font-semibold">
              Always learning. Always evolving.
            </h3>

            <p className="text-zinc-400 leading-relaxed mt-2">
              Currently exploring AI integration, intelligent
              business automation, workflow optimisation
              and emerging technologies that solve
              real-world business challenges.
            </p>

          </div>

        </motion.div>

      </div>
    </section>
  )
}
