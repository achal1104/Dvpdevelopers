import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal } from './Reveal.jsx'

export default function FloorPlanCard({ image, title, text, to = '/floor-plans', onImageClick, cta = 'View Floor Plan' }) {
  return (
    <Reveal>
      <article className="group border border-gold/30 bg-pearl transition duration-500 hover:-translate-y-1 hover:shadow-xl">
        <button onClick={onImageClick} className="block w-full cursor-zoom-in overflow-hidden bg-pearl p-6 md:p-10" aria-label={`Open ${title}`}>
          <img src={image} alt={title} loading="lazy" className="mx-auto max-h-[460px] w-auto object-contain transition duration-700 group-hover:scale-[1.03]" />
        </button>
        <div className="border-t border-gold/30 p-7">
          <h3 className="text-3xl">{title}</h3>
          <p className="mt-3 leading-relaxed text-charcoal/70">{text}</p>
          <Link to={to} className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold transition hover:gap-4">{cta} <ArrowRight size={16} /></Link>
        </div>
      </article>
    </Reveal>
  )
}
