import PageTransition from '../components/PageTransition.jsx'
import { PageHeader, Reveal, RevealImage, SectionTitle } from '../components/Reveal.jsx'
import { IMG } from '../data/assets.js'

const blocks = [
  { eyebrow: 'Project Overview', title: 'A residential community at Kirkatwadi, Pune.', text: 'The proposed residential development brings together contemporary architecture, practical residential layouts and organised common spaces. It is planned as two residential wings, an A Wing and a B Wing, set on a single site with clear vehicular access and a defined entrance.', image: IMG.aerialEntry },
  { eyebrow: 'Architectural Concept', title: 'Calm lines with a warm accent.', text: 'The facades are composed of tall vertical fins and recessed windows in soft stone tones, punctuated by warm accent panels. The result is a restrained, modern elevation that reads clearly from the street and from the air.', image: IMG.front },
  { eyebrow: 'Residential Planning', title: 'One and two bedroom homes, arranged around a central passage.', text: 'Each typical floor groups its homes on either side of a central passage that connects lift lobbies, stairs and service ducts. Homes are offered as 1 BHK and 2 BHK apartments, each with its own entrance lobby and balcony, and each carefully proportioned to place living, kitchen and bedroom spaces efficiently.', image: IMG.wingA, contain: true },
  { eyebrow: 'Building Design', title: 'Lifted above the ground on a parking level.', text: 'The residential floors sit above a covered parking level, with a further basement parking floor below. This keeps vehicles organised and lets the building meet the landscape with open, planted edges.', image: IMG.garden },
  { eyebrow: 'Open Spaces', title: 'Greenery at the entrance and above.', text: 'A landscaped open space sits over the entrance slab at the front of the site, and the aerial renders show planted terrace areas at the top of the building, creating relief from the built form.', image: IMG.aerialTerrace },
  { eyebrow: 'Entrance & Circulation', title: 'Clear arrival, organised movement.', text: 'Entry and exit points, an entrance plaza with a security cabin, internal driveways around the building and a separate entry to basement parking keep movement across the site simple. Lifts and stairs in each wing connect parking, lobby and residential floors.', image: IMG.site, contain: true }
]

export default function About() {
  return (
    <PageTransition title="About the Project" description="A thoughtfully designed residential community at Kirkatwadi, Pune by DVP Developers: architectural concept, residential planning, open spaces and circulation.">
      <PageHeader eyebrow="About Project" title="A Thoughtfully Designed Residential Community." text="The proposed residential development at Kirkatwadi, Pune, brings together contemporary architecture, practical residential layouts and organised common spaces." image={{ src: IMG.aerialEntry }} />
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {blocks.map((b, i) => (
          <section key={b.title} className={`grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 ${i < blocks.length - 1 ? 'border-b border-gold/20' : ''}`}>
            <div className={i % 2 ? 'lg:order-2' : ''}>
              <Reveal>
                <p className="eyebrow mb-4">{b.eyebrow}</p>
                <h2 className="text-3xl leading-tight md:text-4xl">{b.title}</h2>
                <span className="gold-rule mt-6" />
                <p className="mt-6 leading-relaxed text-charcoal/75">{b.text}</p>
              </Reveal>
            </div>
            <RevealImage src={b.image} alt={b.title} className={b.contain ? 'max-h-[620px] bg-pearl p-4' : 'aspect-[4/3]'} />
          </section>
        ))}
      </div>
    </PageTransition>
  )
}
