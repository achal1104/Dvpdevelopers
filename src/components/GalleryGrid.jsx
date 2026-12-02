import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Expand } from 'lucide-react'
import { CATEGORIES } from '../data/assets.js'
import ImageLightbox from './ImageLightbox.jsx'

export default function GalleryGrid({ items, showFilters = true }) {
  const [cat, setCat] = useState('All')
  const [idx, setIdx] = useState(null)
  const list = useMemo(() => (cat === 'All' ? items : items.filter((i) => i.cat === cat)), [cat, items])
  return (
    <div>
      {showFilters && (
        <div className="mb-12 flex flex-wrap gap-3">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`border px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] transition ${cat === c ? 'border-gold bg-gold text-charcoal' : 'border-gold/40 hover:border-gold'}`}>{c}</button>
          ))}
        </div>
      )}
      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {list.map((it, i) => (
            <motion.figure layout key={it.cat + it.title} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
              className="group relative mb-6 cursor-zoom-in break-inside-avoid overflow-hidden bg-pearl" onClick={() => setIdx(i)}>
              <img src={it.src} alt={it.title} loading="lazy" className={`w-full object-cover transition duration-[1200ms] group-hover:scale-105 ${it.cat.includes('Plan') || it.cat === 'Site Layout' ? 'object-contain p-3' : ''}`} />
              <figcaption className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-charcoal/70 via-transparent to-transparent p-5 text-white opacity-0 transition duration-500 group-hover:opacity-100">
                <span><span className="block text-[10px] uppercase tracking-[0.25em] text-gold">{it.cat}</span><span className="font-serif text-xl">{it.title}</span></span>
                <Expand size={20} />
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>
      <ImageLightbox items={list} index={idx} onChange={setIdx} />
    </div>
  )
}
