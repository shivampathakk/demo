import { Phone, MessageCircle } from "lucide-react"

const PHONE = "+918299077817"
const WA_NUMBER = "918299077817"

export default function FloatingActions() {
  const waLink = `https://wa.me/${WA_NUMBER}`
  const callLink = `tel:${PHONE}`

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={waLink}
        target="_blank"
        rel="noreferrer"
        className="group inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-soft transition hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
        aria-label="WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle className="transition group-hover:rotate-[-8deg]" size={20} />
      </a>

      <a
        href={callLink}
        className="group inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-soft transition hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-slate-500/40"
        aria-label="Call"
        title="Call"
      >
        <Phone className="transition group-hover:rotate-[8deg]" size={20} />
      </a>
    </div>
  )
}
