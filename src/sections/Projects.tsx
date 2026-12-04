
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

const categories = [
  'All',
  'Artificial Intelligence',
  'Software Engineering',
  'Automation',
]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        )

  return (
    <section
      id="projects"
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
            03 / Selected Work
          </p>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Ideas turned into reality.
          </h2>

          <p className="text-zinc-400 text-lg mt-4 max-w-2xl">
            A selection of my work across software
            engineering, artificial intelligence
            and business automation.
          </p>
        </motion.div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-3 mb-10">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                activeCategory === category
                  ? 'bg-white text-black'
                  : 'bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start"
        >
          <AnimatePresence>

            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}

          </AnimatePresence>
        </motion.div>

        <p className="text-center text-zinc-500 text-sm mt-12">
          Continuously learning, experimenting and building.
        </p>

      </div>
    </section>
  )
}
