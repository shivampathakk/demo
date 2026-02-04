import Section from "../components/Section.jsx"
import Gallery from "../components/Gallery.jsx"
import { galleryImages } from "../data/gallery.js"

export default function Resources() {
  return (
    <div>
      <Section
        eyebrow="Resources"
        title="Media Library"
        subtitle="Photos and moments from training, labs, and engagement activities."
      >
        <Gallery images={galleryImages} />
      </Section>
    </div>
  )
}
