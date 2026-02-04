import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"
import FloatingActions from "./components/FloatingActions.jsx"

import Home from "./pages/Home.jsx"
import About from "./pages/About.jsx"
import Programs from "./pages/Programs.jsx"
import Impact from "./pages/Impact.jsx"
import Partnerships from "./pages/Partnerships.jsx"
import Resources from "./pages/Resources.jsx"
import GetInvolved from "./pages/GetInvolved.jsx"
import Contact from "./pages/Contact.jsx"
import NotFound from "./pages/NotFound.jsx"

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/partnerships" element={<Partnerships />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  )
}
