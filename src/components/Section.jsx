import { motion } from "framer-motion"

export default function Section({ eyebrow, title, subtitle, children, id }) {
  return (
    <section id={id} className="py-14 sm:py-18">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          {eyebrow ? <p className="text-sm font-semibold tracking-wide text-emerald-700">{eyebrow}</p> : null}
          {title ? <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2> : null}
          {subtitle ? <p className="mt-3 text-slate-600">{subtitle}</p> : null}
        </motion.div>

        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  )
}
