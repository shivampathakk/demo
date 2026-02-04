import Container from "../components/Container.jsx"
import { Link } from "react-router-dom"
import Button from "../components/Button.jsx"

export default function NotFound() {
  return (
    <Container className="py-20">
      <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-soft text-center">
        <div className="text-2xl font-semibold">Page not found</div>
        <p className="mt-2 text-slate-600">The page you’re looking for doesn’t exist.</p>
        <div className="mt-6">
          <Button as={Link} to="/">Go Home</Button>
        </div>
      </div>
    </Container>
  )
}
