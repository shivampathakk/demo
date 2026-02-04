import Section from "../components/Section.jsx"
import Button from "../components/Button.jsx"
import { Link } from "react-router-dom"

export default function GetInvolved() {
  return (
    <div>
      <Section
        eyebrow="Get involved"
        title="Careers, volunteering, and support"
        subtitle="If you believe skills must lead to real work, real value, and real dignity — we should work together."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="text-base font-semibold">Careers</div>
            <p className="mt-2 text-sm text-slate-600">Trainers, lab coordinators, placement support, and program roles.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="text-base font-semibold">Volunteering</div>
            <p className="mt-2 text-sm text-slate-600">Mentorship, guest sessions, mock interviews, and industry exposure.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="text-base font-semibold">Donate / Sponsor</div>
            <p className="mt-2 text-sm text-slate-600">Sponsor a student or batch, or support a lab module.</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button as={Link} to="/contact">Talk to us</Button>
          <Button as={Link} to="/partnerships" variant="ghost">Partnership options</Button>
        </div>
      </Section>
    </div>
  )
}
