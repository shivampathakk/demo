import Section from "../components/Section.jsx"
import Button from "../components/Button.jsx"
import { Link } from "react-router-dom"

export default function Partnerships() {
  return (
    <div>
      <Section
        eyebrow="Partnerships"
        title="Join us in building India’s future workforce"
        subtitle="We collaborate with industry, CSR, government, and global partners to deliver credible, scalable skilling."
      >
        <div className="grid gap-4 lg:grid-cols-4">
          {[
            { t: "CSR & donors", d: "Sponsor labs, batches, or outcomes-driven programs." },
            { t: "Industry & MSMEs", d: "Define job roles, placements, apprenticeships, and mentorship." },
            { t: "Governments & agencies", d: "Strengthen institutions with quality systems and labs." },
            { t: "International collaboration", d: "Exchange best practices, curriculum, and excellence benchmarks." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-base font-semibold">{x.t}</div>
              <p className="mt-2 text-sm text-slate-600">{x.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button as={Link} to="/contact">Partner With YPSVEF</Button>
          <Button as={Link} to="/resources" variant="ghost">View media</Button>
        </div>
      </Section>
    </div>
  )
}
