import { Reveal, RevealImage } from './Reveal.jsx'

export default function ProjectCard({ image, title, text, index = 0, onClick }) {
  return (
    <Reveal delay={(index % 3) * 0.1}>
      <div className="group transition duration-500 hover:-translate-y-1">
        <RevealImage src={image} alt={title} className="aspect-[4/3]" onClick={onClick} />
        <h3 className="mt-6 text-2xl transition group-hover:text-gold">{title}</h3>
        <p className="mt-3 leading-relaxed text-charcoal/70">{text}</p>
      </div>
    </Reveal>
  )
}
