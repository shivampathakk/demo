import { Link } from "react-router-dom"
import Container from "./Container.jsx"

export default function Footer() {
  return (
    <footer className="border-t border-slate-200">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="text-lg font-semibold">YPSVEF</div>
            <p className="mt-2 text-sm text-slate-600 max-w-md">
              Industry-led capability building for a green, modern India — focused on quality training,
              employability outcomes, and responsible delivery.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold">Quick links</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link className="hover:text-slate-900" to="/resources">Media Library</Link></li>
              <li><Link className="hover:text-slate-900" to="/partnerships">Partner With Us</Link></li>
              <li><Link className="hover:text-slate-900" to="/contact">Contact</Link></li>
              <li><Link className="hover:text-slate-900" to="/get-involved">Careers & Volunteering</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold">Policies</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><a className="hover:text-slate-900" href="#">Accessibility</a></li>
              <li><a className="hover:text-slate-900" href="#">FAQs</a></li>
              <li><a className="hover:text-slate-900" href="#">Sitemap</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} YPSVEF. All rights reserved.</div>
         
        </div>
      </Container>
    </footer>
  )
}
