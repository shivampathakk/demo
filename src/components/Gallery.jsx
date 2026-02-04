import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"

export default function Gallery({ images }) {
  const [index, setIndex] = useState(-1)

  const slides = useMemo(() => {
    return (images || []).map((img) => ({ src: img.src, alt: img.alt || "" }))
  }, [images])

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(images || []).map((img, i) => (
          <motion.button
            key={img.src}
            type="button"
            onClick={() => setIndex(i)}
            className="group relative overflow-hidden rounded-2xl bg-slate-100 shadow-soft"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.35, delay: Math.min(i * 0.03, 0.18) }}
          >
            <img
              src={img.src}
              alt={img.alt || "Gallery image"}
              className="h-64 w-full object-cover transition duration-500 group-hover:scale-[1.05]"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 opacity-0 transition group-hover:opacity-100" />
          </motion.button>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={slides}
        carousel={{ finite: false }}
      />
    </>
  )
}
