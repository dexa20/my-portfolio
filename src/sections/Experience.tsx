
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react'

import { experiences } from '../data/experience'

export default function Experience() {
  const [expanded, setExpanded] = useState<number[]>([])

  const toggleExperience = (id: number) => {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    )
  }

  return (
    <section
      id="experience"
      className="py-28 px-6 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-blue-400 text-sm font-medium tracking-widest uppercase mb-4">
            02 / Experience
          </p>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            My professional journey.
          </h2>

          <p className="text-zinc-400 text-lg mt-4 max-w-2xl">
            From building enterprise software to working
            within international aviation operations.
          </p>
        </motion.div>

        {/* Career timeline */}
        <div className="relative">

          <div className="absolute left-[19px] top-5 bottom-5 w-px bg-gradient-to-b from-blue-500 via-zinc-700 to-transparent" />

          <div className="space-y-8">

            {experiences.map((experience, index) => (
              <motion.article
                key={experience.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="relative pl-14 md:pl-20"
              >

                {/* Timeline icon */}
                <div className="absolute left-0 top-8 w-10 h-10 rounded-full bg-zinc-900 border border-blue-500/40 flex items-center justify-center">
                  <BriefcaseBusiness
                    size={18}
                    className="text-blue-400"
                  />
                </div>

                {/* Experience card */}
                <div className="rounded-3xl border border-white/10 bg-zinc-900/50 p-6 md:p-10 hover:border-blue-500/30 transition-colors duration-300">

                  {/* Date and status */}
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

                    <div className="flex items-center gap-2 text-zinc-500 text-sm">
                      <CalendarDays size={16} />
                      {experience.period}
                    </div>

                    {experience.current && (
                      <span className="flex items-center gap-2 text-green-400 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1 text-xs">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        Current role
                      </span>
                    )}

                  </div>

                  {/* Role */}
                  <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
                    {experience.role}
                  </h3>

                  <p className="text-blue-400 text-lg mt-2">
                    {experience.company}
                  </p>

                  <div className="flex items-center gap-2 text-zinc-500 text-sm mt-3">
                    <MapPin size={15} />
                    {experience.location}
                  </div>

                  <p className="text-zinc-400 leading-relaxed mt-6 max-w-4xl">
                    {experience.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mt-6">

                    {experience.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full px-3 py-1.5 text-sm bg-white/5 border border-white/10 text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}

                  </div>

                  {/* Expandable contributions */}
                  <div className="mt-8 border-t border-white/10 pt-6">

                    <button
                      onClick={() =>
                        toggleExperience(experience.id)
                      }
                      aria-expanded={expanded.includes(experience.id)}
                      aria-controls={`contributions-${experience.id}`}
                      className="w-full flex items-center justify-between gap-4 text-blue-400 hover:text-blue-300 transition cursor-pointer"
                    >
                      <span className="font-medium">
                        {expanded.includes(experience.id)
                          ? 'Hide key contributions'
                          : 'View key contributions'}
                      </span>

                      <motion.div
                        animate={{
                          rotate: expanded.includes(experience.id)
                            ? 180
                            : 0,
                        }}
                      >
                        <ChevronDown size={20} />
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {expanded.includes(experience.id) && (
                        <motion.div
                          id={`contributions-${experience.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <ul className="space-y-4 pt-6">

                            {experience.achievements.map(
                              (achievement) => (
                                <li
                                  key={achievement}
                                  className="flex items-start gap-3 text-zinc-400 leading-relaxed"
                                >
                                  <ArrowUpRight
                                    size={18}
                                    className="text-blue-400 shrink-0 mt-1"
                                  />

                                  <span>{achievement}</span>
                                </li>
                              )
                            )}

                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>

                </div>
              </motion.article>
            ))}

          </div>
        </div>

      </div>
    </section>
  )
}
