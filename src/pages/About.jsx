import Section from "../components/Section.jsx"

export default function About() {
  return (
    <div>
      <Section
        eyebrow="About"
        title="Mission, vision, and our story"
        subtitle="YPSVEF exists to ensure vocational education becomes aspirational, respected, and effective."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft lg:col-span-2">
            <h3 className="text-base font-semibold">Our purpose</h3>
            <p className="mt-3 text-sm text-slate-600">
              Building skills that last careers — not just courses. India’s demographic advantage succeeds only if
              youth are trained for changing technologies, green and digital transitions, and lifelong learning.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["Industry-aligned skills", "Not outdated courses"],
                ["Quality training", "Not mass certification"],
                ["Employability", "Not just enrolment"],
                ["Responsible delivery", "Low-waste, ESG-aligned"],
              ].map(([a, b]) => (
                <div key={a} className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                  <div className="text-sm font-semibold">{a}</div>
                  <div className="mt-1 text-xs text-slate-600">{b}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <h3 className="text-base font-semibold">Leadership & team</h3>
            <p className="mt-3 text-sm text-slate-600">
              A delivery-focused team working with industry, MSMEs, institutions, and partners to ensure skills translate to jobs.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li>• Governance & accountability</li>
              <li>• Training delivery systems</li>
              <li>• Lab standardization</li>
              <li>• Assessment & outcomes</li>
            </ul>
          </div>
        </div>
      </Section>
    </div>
  )
}
