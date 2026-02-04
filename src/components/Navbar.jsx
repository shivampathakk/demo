import { NavLink } from "react-router-dom"
import Container from "./Container.jsx"
import { Menu, X } from "lucide-react"
import { useState } from "react"

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Schools & Programs" },
  { to: "/impact", label: "Impact" },
  { to: "/partnerships", label: "Partnerships" },
  { to: "/resources", label: "Resources" },
  { to: "/get-involved", label: "Get Involved" },
  { to: "/contact", label: "Contact" },
]

function LinkItem({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        "rounded-xl px-3 py-2 text-sm font-medium transition " +
        (isActive ? "bg-emerald-50 text-emerald-800" : "text-slate-700 hover:bg-slate-50")
      }
    >
      {label}
    </NavLink>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <Container className="py-3">
        <div className="flex items-center justify-between gap-3">
          <NavLink to="/" className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-white font-extrabold">Y</div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">YPSVEF</div>
              <div className="text-xs text-slate-500">Future-ready vocational skills</div>
            </div>
          </NavLink>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((n) => <LinkItem key={n.to} to={n.to} label={n.label} />)}
          </nav>

          <button
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-2xl ring-1 ring-slate-200 hover:bg-slate-50"
            onClick={() => setOpen((v) => !v)}
            aria-label="Open menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {open ? (
          <div className="lg:hidden mt-3 grid gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft">
            {nav.map((n) => <LinkItem key={n.to} to={n.to} label={n.label} onClick={() => setOpen(false)} />)}
          </div>
        ) : null}
      </Container>
    </header>
  )
}
