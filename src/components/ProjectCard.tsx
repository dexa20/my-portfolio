
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  BrainCircuit,
  Network,
  Workflow,
  ChevronDown,
} from 'lucide-react'

import type { projects } from '../data/projects'

type Project = (typeof projects)[number]

interface ProjectCardProps {
  project: Project
}

const icons = {
  brain: BrainCircuit,
  network: Network,
  workflow: Workflow,
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false)

  const Icon =
    icons[project.icon as keyof typeof icons] || Network

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group rounded-3xl border border-white/10 bg-zinc-900/50 overflow-hidden hover:border-blue-500/40 transition-colors"
    >

      {/* Project cover */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-zinc-900 via-blue-950/30 to-zinc-950 flex items-center justify-center">

        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:30px_30px]" />

            <div className="absolute w-40 h-40 rounded-full bg-blue-600/20 blur-[70px]" />

            <Icon
              size={85}
              strokeWidth={1}
              className="relative text-blue-400 group-hover:scale-110 transition-transform duration-500"
            />
          </>
        )}

        {/* Project type */}
        <div className="absolute top-4 left-4 rounded-full border border-white/10 bg-black/50 backdrop-blur-md px-3 py-1.5 text-xs text-zinc-300">
          {project.type}
        </div>

        {/* Featured project badge */}
        {project.featured && (
          <span className="absolute top-4 right-4 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 px-3 py-1.5 text-xs">
            Featured
          </span>
        )}

      </div>

      {/* Project information */}
      <div className="p-6 md:p-8">

        <div className="flex items-center justify-between gap-3 mb-4">

          <p className="text-blue-400 text-sm">
            {project.category}
          </p>

          <span className="text-xs text-zinc-500">
            {project.status}
          </span>

        </div>

        {/* Project title */}
        <h3 className="text-2xl font-semibold tracking-tight">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-zinc-400 leading-relaxed mt-4">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mt-6">

          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300"
            >
              {technology}
            </span>
          ))}

        </div>

        {/* Expandable case study */}
        <div className="mt-8 pt-6 border-t border-white/10">

          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls={`project-details-${project.id}`}
            className="w-full flex items-center justify-between text-blue-400 hover:text-blue-300 cursor-pointer"
          >
            <span className="font-medium">
              {expanded
                ? 'Close case study'
                : 'View case study'}
            </span>

            <motion.div
              animate={{
                rotate: expanded ? 180 : 0,
              }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown size={20} />
            </motion.div>

          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={`project-details-${project.id}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: 'auto',
                  opacity: 1,
                }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >

                <div className="space-y-6 pt-6">

                  {/* Problem */}
                  <div>
                    <h4 className="font-semibold mb-2">
                      The Problem
                    </h4>

                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {project.problem}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <h4 className="font-semibold mb-2">
                      The Solution
                    </h4>

                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>

                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>

    </motion.article>
  )
}
