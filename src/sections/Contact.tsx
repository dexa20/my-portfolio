
import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'motion/react'
import {
  Mail,
  MapPin,
  FileText,
  Download,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from 'lucide-react'

import { contactInfo } from '../data/contact'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email)
      setCopied(true)
      setCopyError(false)

      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      setCopyError(true)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const subject = encodeURIComponent(formData.subject)

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `${formData.message}`
    )

    window.location.href =
      `mailto:${contactInfo.email}?subject=${subject}&body=${body}`
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white placeholder:text-zinc-600 outline-none focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/10 transition'

  return (
    <section
      id="contact"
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
            06 / Get In Touch
          </p>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Let's build something
            <br className="hidden md:block" />

            <span className="text-blue-400">
              {' '}meaningful.
            </span>
          </h2>

          <p className="text-zinc-400 text-lg mt-6 max-w-2xl leading-relaxed">
            Have an opportunity, a project in mind or just
            want to connect? I'd love to hear from you.
          </p>
        </motion.div>

        {/* Contact layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-5 min-w-0"
          >

            {/* Email card */}
            <div className="rounded-3xl border border-white/10 bg-zinc-900/50 p-7">

              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-5">
                <Mail
                  size={24}
                  className="text-blue-400"
                />
              </div>

              <h3 className="text-xl font-semibold">
                Email me
              </h3>

              <p className="text-zinc-500 text-sm mt-2">
                For opportunities and project enquiries.
              </p>

              <div className="flex items-center justify-between gap-3 mt-5">

                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-zinc-300 hover:text-blue-400 transition break-all"
                >
                  {contactInfo.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="shrink-0 p-3 rounded-xl border border-white/10 hover:bg-white/10 transition cursor-pointer"
                >
                  {copied ? (
                    <Check
                      size={18}
                      className="text-green-400"
                    />
                  ) : (
                    <Copy
                      size={18}
                      className="text-zinc-400"
                    />
                  )}
                </button>

              </div>

              {copied && (
                <p
                  role="status"
                  className="text-green-400 text-sm mt-3"
                >
                  Email copied to clipboard.
                </p>
              )}

              {copyError && (
                <p
                  role="status"
                  className="text-zinc-400 text-sm mt-3"
                >
                  Unable to copy automatically.
                  Please copy the email manually.
                </p>
              )}

            </div>

            {/* Location card */}
            <div className="rounded-3xl border border-white/10 bg-zinc-900/50 p-7">

              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-5">
                <MapPin
                  size={24}
                  className="text-blue-400"
                />
              </div>

              <h3 className="text-xl font-semibold">
                Location
              </h3>

              <p className="text-zinc-400 mt-3">
                {contactInfo.location}
              </p>

              <div className="flex items-center gap-2 mt-4 text-sm text-zinc-400">

                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

                {contactInfo.availability}

              </div>

            </div>

            {/* CV card */}
            <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-zinc-900/50 p-7">

              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-5">
                <FileText
                  size={24}
                  className="text-blue-400"
                />
              </div>

              <h3 className="text-xl font-semibold">
                Curriculum Vitae
              </h3>

              <p className="text-zinc-400 text-sm leading-relaxed mt-3">
                Download my CV to explore my education,
                professional experience and technical background.
              </p>

              <a
                href={contactInfo.cv}
                download="Dinira-Pathirana-CV.pdf"
                className="flex items-center justify-center gap-3 w-full mt-6 rounded-xl bg-white text-black px-5 py-3.5 font-medium hover:bg-zinc-200 transition"
              >
                <Download size={18} />
                Download CV
              </a>

            </div>

          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 rounded-3xl border border-white/10 bg-zinc-900/50 p-7 md:p-10"
          >

            <h3 className="text-3xl font-semibold tracking-tight">
              Send a message
            </h3>

            <p className="text-zinc-400 mt-3">
              Tell me a little about what you have in mind.
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-6 mt-8"
            >

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-zinc-300 mb-2"
                >
                  Your name
                </label>

                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="John Smith"
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      name: event.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-zinc-300 mb-2"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      email: event.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm text-zinc-300 mb-2"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  required
                  placeholder="Project enquiry"
                  value={formData.subject}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      subject: event.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-zinc-300 mb-2"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  required
                  rows={6}
                  placeholder="Tell me about your idea..."
                  value={formData.message}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      message: event.target.value,
                    })
                  }
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-4 flex items-center justify-center gap-3 transition-colors cursor-pointer"
              >
                Open email draft
                <Send size={18} />
              </button>

              <p className="text-xs text-zinc-500 text-center leading-relaxed">
                This form opens your email application
                with your message ready to send.
              </p>

            </form>

          </motion.div>

        </div>

        {/* Closing message */}
        <div className="mt-12 text-center">

          <a
            href={`mailto:${contactInfo.email}`}
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-blue-400 transition"
          >
            Prefer a direct conversation? Email me
            <ArrowUpRight size={16} />
          </a>

        </div>

      </div>
    </section>
  )
}
