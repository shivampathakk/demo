import Section from "../components/Section.jsx"

export default function Impact() {
  return (
    <div>
      <Section
        eyebrow="Impact"
        title="Outcomes over certificates"
        subtitle="We measure success by jobs, apprenticeships, and sustainable livelihoods — not only enrolment."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            { t: "Wage employment", d: "Placement readiness, interview practice, and employer connections." },
            { t: "Apprenticeships", d: "Work-integrated learning aligned to real shopfloor systems." },
            { t: "Micro-enterprises", d: "Self-employment pathways with practical support and market linkage." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-base font-semibold">{x.t}</div>
              <p className="mt-2 text-sm text-slate-600">{x.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-base font-semibold">Case studies</h3>
            <p className="mt-2 text-sm text-slate-600">
              Add real stories here: trainee journey, skill development, and how it translated into work.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-base font-semibold">Alumni success</h3>
            <p className="mt-2 text-sm text-slate-600">
              Add alumni profiles here: job role, employer, location, and growth milestones.
            </p>
          </div>
        </div>
      </Section>
    </div>
  )
}
