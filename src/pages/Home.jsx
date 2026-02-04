import { motion } from "framer-motion"
import Container from "../components/Container.jsx"
import Section from "../components/Section.jsx"
import Button from "../components/Button.jsx"
import { CheckCircle2, Leaf, Briefcase, Gauge, Sparkles } from "lucide-react"
import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div>
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(800px_circle_at_30%_10%,rgba(16,185,129,0.18),transparent_55%),radial-gradient(900px_circle_at_80%_30%,rgba(15,23,42,0.09),transparent_60%)]" />
        <Container className="relative py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-100">
                <Leaf size={14} /> Industry-led vocational skills for a green, modern India
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl"
              >
                Not just skilling. <span className="text-emerald-700">Industry-led capability building.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="mt-5 max-w-xl text-slate-600"
              >
                YPSVEF is a not-for-profit building future-ready vocational skills that lead to real jobs,
                sustainable livelihoods, and industry relevance. We work at the intersection of industry needs,
                youth aspirations, and national priorities.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Button as={Link} to="/programs">Explore Our Work</Button>
                <Button as={Link} to="/partnerships" variant="ghost">Partner With Us</Button>
              </motion.div>

              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: <Briefcase size={18} />, t: "Employability-first", d: "Wage jobs, apprenticeships, entrepreneurship." },
                  { icon: <Gauge size={18} />, t: "Quality as a system", d: "SOP-driven training, labs, and assessments." },
                  { icon: <Leaf size={18} />, t: "Zero-waste labs", d: "Reduced wastage, circular use, lower cost." },
                  { icon: <Sparkles size={18} />, t: "Future-ready trades", d: "Green energy, smart infra, modern tech." },
                ].map((x) => (
                  <div key={x.t} className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-soft">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <span className="grid h-9 w-9 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
                        {x.icon}
                      </span>
                      {x.t}
                    </div>
                    <p className="mt-2 text-sm text-slate-600">{x.d}</p>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="absolute -inset-6 rounded-[2.25rem] bg-emerald-100/60 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2.25rem] border border-slate-200 bg-white shadow-soft">
                <img
                  src="/gallery/_DSC3007.jpg"
                  alt="Skill training"
                  className="h-[420px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="inline-flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-2 text-xs font-semibold text-slate-900 shadow-soft">
                    <CheckCircle2 size={16} className="text-emerald-700" />
                    Hands-on, modular, industry-aligned training
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </div>

      <Section
        eyebrow="Our positioning"
        title="India needs industry-ready skills — not just trained youth"
        subtitle="We design and deliver vocational training that is industry-led, future-ready, outcome-driven, and responsible."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { t: "Industry-led", d: "Defined by real job roles, tools, and systems used on the shopfloor." },
            { t: "Future-ready", d: "Aligned to green energy, smart infrastructure, and modern technologies." },
            { t: "Outcome-driven", d: "Focused on employment, apprenticeships, and entrepreneurship." },
            { t: "Responsible", d: "Low-cost, low-waste, ESG-aligned delivery models." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-base font-semibold">{x.t}</div>
              <p className="mt-2 text-sm text-slate-600">{x.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="What we do"
        title="Four pillars of delivery"
        subtitle="Doing fewer things exceptionally well — with a system for quality and scale."
      >
        <div className="grid gap-4 lg:grid-cols-4">
          {[
            { t: "Future-ready training", d: "Green construction, electrical & electronics, energy/solar, competition excellence." },
            { t: "Quality system", d: "SOPs, standardized labs, robust assessments, trainer upskilling." },
            { t: "Zero-waste labs", d: "Reduced wastage, circular use, lower cost per trainee, scalable models." },
            { t: "Livelihood outcomes", d: "Jobs, apprenticeships, micro-enterprises with industry & ecosystem partners." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-base font-semibold">{x.t}</div>
              <p className="mt-2 text-sm text-slate-600">{x.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button as={Link} to="/impact" variant="ghost">See Impact</Button>
          <Button as={Link} to="/resources">View Media Library</Button>
        </div>
      </Section>
    </div>
  )
}
