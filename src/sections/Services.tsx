
import { motion } from 'motion/react'
import {
  BrainCircuit,
  Workflow,
  Code2,
  ChartNoAxesCombined,
  Check,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'

import { services } from '../data/services'

const icons = {
  brain: BrainCircuit,
  workflow: Workflow,
  code: Code2,
  chart: ChartNoAxesCombined,
}

export default function Services() {
  return (
    <section
      id="services"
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
            05 / What I Do
          </p>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Technology with purpose.
          </h2>

          <p className="text-zinc-400 text-lg mt-4 max-w-3xl leading-relaxed">
            My areas of focus include building smarter
            digital solutions, simplifying business processes
            and exploring how emerging technologies can
            create meaningful business value.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {services.map((service, index) => {

            const Icon =
              icons[service.icon as keyof typeof icons]
              || Code2

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/50 p-8 md:p-10 hover:border-blue-500/40 transition-colors duration-300"
              >

                {/* Background glow */}
                <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-blue-600/10 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative">

                  {/* Icon and number */}
                  <div className="flex items-center justify-between mb-8">

                    <div className="w-16 h-16 rounded-2xl border border-blue-500/20 bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">

                      <Icon
                        size={30}
                        strokeWidth={1.6}
                        className="text-blue-400"
                      />

                    </div>

                    <span className="text-4xl font-bold tracking-tighter text-zinc-700">
                      {service.number}
                    </span>

                  </div>

                  {/* Service title */}
                  <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
                    {service.title}
                  </h3>

                  {/* Service description */}
                  <p className="text-zinc-400 leading-relaxed mt-4">
                    {service.description}
                  </p>

                  {/* Service features */}
                  <div className="border-t border-white/10 mt-8 pt-6">

                    <ul className="space-y-4">

                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-3"
                        >

                          <div className="w-6 h-6 shrink-0 rounded-full bg-blue-500/10 flex items-center justify-center">

                            <Check
                              size={14}
                              className="text-blue-400"
                            />

                          </div>

                          <span className="text-sm text-zinc-300">
                            {feature}
                          </span>

                        </li>
                      ))}

                    </ul>

                  </div>

                </div>

              </motion.article>
            )
          })}

        </div>

        {/* Collaboration call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-zinc-900 to-zinc-950 mt-10 p-8 md:p-14"
        >

          {/* Decorative background */}
          <div className="absolute -right-20 -bottom-32 w-96 h-96 rounded-full bg-blue-600/15 blur-[100px] pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">

            <div className="max-w-2xl">

              <div className="flex items-center gap-2 text-blue-400 text-sm mb-5">
                <Sparkles size={18} />
                Open to collaboration
              </div>

              <h3 className="text-3xl md:text-4xl font-bold tracking-tight">
                Have a problem worth solving?
              </h3>

              <p className="text-zinc-400 leading-relaxed mt-4">
                I'm interested in collaborating with individuals
                and businesses to explore practical technology
                solutions, automation opportunities and
                innovative digital projects.
              </p>

            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 shrink-0 rounded-full bg-white text-black px-7 py-4 font-medium hover:bg-zinc-200 transition-colors"
            >
              Let's discuss your idea
              <ArrowUpRight size={20} />
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  )
}
