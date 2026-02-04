import Section from "../components/Section.jsx"
import { Link } from "react-router-dom"
import Button from "../components/Button.jsx"

export default function Programs() {
  return (
    <div>
      <Section
        eyebrow="Schools & Programs"
        title="Modern trades aligned to 2030 and beyond"
        subtitle="Hands-on, modular programs built around real job roles, tools, and systems."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            { t: "Green construction skills", d: "Masonry, painting & finishing, sustainable building practices." },
            { t: "Electrical & electronics systems", d: "Industrial wiring, electronics troubleshooting, safety-first practice." },
            { t: "Energy, solar & electrification", d: "Solar PV basics, installation readiness, maintenance workflows." },
            { t: "Competition excellence", d: "IndiaSkills / WorldSkills benchmarks to push performance." },
            { t: "Trainer upskilling", d: "Modern pedagogy, assessment literacy, and lab discipline." },
            { t: "Standardized labs", d: "Repeatable setups that scale responsibly across locations." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-base font-semibold">{x.t}</div>
              <p className="mt-2 text-sm text-slate-600">{x.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <div className="text-sm font-semibold text-emerald-900">Want program details?</div>
          <p className="mt-1 text-sm text-emerald-900/80">
            We can share course structure, lab requirements, and delivery plan based on your location and partner needs.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button as={Link} to="/contact">Talk to us</Button>
            <Button as={Link} to="/partnerships" variant="ghost">Partnership models</Button>
          </div>
        </div>
      </Section>
    </div>
  )
}
