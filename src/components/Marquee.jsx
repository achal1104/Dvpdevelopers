const words = ['Contemporary Architecture', 'Thoughtful Planning', 'Landscaped Open Spaces', 'Organised Parking', 'Calm Living', 'Crafted for Life']

export default function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="overflow-hidden border-y border-gold/40 bg-pearl py-5">
      <div className="marquee flex w-max gap-12 whitespace-nowrap">
        {row.concat(row).map((w, i) => (
          <span key={i} className="flex items-center gap-12 font-serif text-2xl italic text-charcoal/70">{w}<span className="text-gold">◆</span></span>
        ))}
      </div>
    </div>
  )
}
