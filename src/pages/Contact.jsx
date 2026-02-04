import { useMemo, useState } from "react"
import Section from "../components/Section.jsx"
import Button from "../components/Button.jsx"

const PHONE = "+91 8299077817"
const WA_NUMBER = "918299077817"

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    organisation: "",
    reason: "Partnership",
    message: "",
  })

  const waHref = useMemo(() => {
    const lines = [
      "Hello YPSVEF,",
      "",
      `Name: ${form.name || "-"}`,
      `Phone: ${form.phone || "-"}`,
      `Email: ${form.email || "-"}`,
      `Organisation: ${form.organisation || "-"}`,
      `Reason: ${form.reason || "-"}`,
      "",
      `Message: ${form.message || "-"}`,
    ].join("\n")
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines)}`
  }, [form])

  function onSubmit(e) {
    e.preventDefault()
    window.open(waHref, "_blank", "noreferrer")
  }

  return (
    <div>
      <Section
        eyebrow="Contact"
        title="Let’s build skills that lead to real work"
        subtitle="Fill the form — WhatsApp will open with a pre-filled message. You can review and hit Send."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft lg:col-span-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
              <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required />
              <Field label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
              <Field label="Organisation" value={form.organisation} onChange={(v) => setForm({ ...form, organisation: v })} />
              <Select
                label="Reason"
                value={form.reason}
                onChange={(v) => setForm({ ...form, reason: v })}
                options={["Partnership", "CSR/Donor", "Placement/Apprenticeship", "Media/PR", "Careers/Volunteering", "Other"]}
              />
              <div className="sm:col-span-2">
                <Textarea label="Message" value={form.message} onChange={(v) => setForm({ ...form, message: v })} required />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="submit">Send on WhatsApp</Button>
              <Button type="button" variant="ghost" onClick={() => setForm({ name:"", phone:"", email:"", organisation:"", reason:"Partnership", message:"" })}>
                Reset
              </Button>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              
            </p>
          </form>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="text-sm font-semibold">Direct contact</div>
            <p className="mt-2 text-sm text-slate-600">
              Prefer calling or messaging directly? Use the quick actions below.
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <a className="block rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 hover:bg-slate-100" href={`tel:+918299077817`}>
                <div className="font-semibold">Call</div>
                <div className="text-slate-600">{PHONE}</div>
              </a>
              <a className="block rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200 hover:bg-emerald-100" target="_blank" rel="noreferrer" href={`https://wa.me/${WA_NUMBER}`}>
                <div className="font-semibold text-emerald-900">WhatsApp</div>
                <div className="text-emerald-900/70">Chat with us</div>
              </a>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}

function Field({ label, value, onChange, required = false }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-medium">{label}{required ? <span className="text-rose-600"> *</span> : null}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="h-11 rounded-2xl border border-slate-200 bg-white px-4 outline-none focus:ring-2 focus:ring-emerald-500/30"
      />
    </label>
  )
}

function Textarea({ label, value, onChange, required = false }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-medium">{label}{required ? <span className="text-rose-600"> *</span> : null}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        rows={5}
        className="rounded-2xl border border-slate-200 bg-white p-4 outline-none focus:ring-2 focus:ring-emerald-500/30"
      />
    </label>
  )
}

function Select({ label, value, onChange, options }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-medium">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 rounded-2xl border border-slate-200 bg-white px-4 outline-none focus:ring-2 focus:ring-emerald-500/30"
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  )
}
