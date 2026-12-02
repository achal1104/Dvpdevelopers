import PageTransition from '../components/PageTransition.jsx'
import { PageHeader, Reveal, RevealImage, SectionTitle, ImageBand, TextColumns } from '../components/Reveal.jsx'
import { Trees, Landmark, ShieldCheck, ArrowUpDown, Car, Route, Building, Zap, Footprints, DoorOpen } from 'lucide-react'
import { IMG, HERO, STOCK } from '../data/assets.js'

const list = [
  { icon: Trees, title: 'Landscaped Open Space', text: 'A planted open space above the entrance slab, shown in the site plan and aerial renders.' },
  { icon: Landmark, title: 'Entrance Plaza', text: 'A defined plaza marks the arrival to the residences at the front of the site.' },
  { icon: ShieldCheck, title: 'Security Cabin', text: 'A security cabin is placed at the entry and exit of the site.' },
  { icon: ArrowUpDown, title: 'Lift Facilities', text: 'Lift lobbies and lifts serve each wing, along with dedicated stair cores.' },
  { icon: Car, title: 'Dedicated Parking', text: 'Covered car parking at ground level and further parking, including two-wheeler parking, in the basement.' },
  { icon: Route, title: 'Organized Internal Driveways', text: 'Driveways run around the building and through the parking levels for clear vehicle movement.' },
  { icon: Building, title: 'Society Office', text: 'A society office is provided on the ground floor.' },
  { icon: Zap, title: 'Electrical Room', text: 'Dedicated electrical rooms are planned at ground level.' },
  { icon: DoorOpen, title: 'Entrance Lobby', text: 'A welcoming entrance lobby sits at the ground floor, with common toilets nearby.' },
  { icon: Footprints, title: 'Common Circulation Spaces', text: 'A central passage on every typical floor connects homes, lift lobbies and stairs.' }
]

export default function Amenities() {
  return (
    <PageTransition title="Amenities" description="Landscaped open space, entrance plaza, security cabin, lifts, parking, driveways, society office and common circulation at the DVP Developers project in Kirkatwadi, Pune.">
      <PageHeader eyebrow="Amenities" title="Spaces that make daily life easier." text="Features shown in the architectural drawings for the residential project at Kirkatwadi, Pune." image={{ src: HERO.entrance }} />
      <section className="section">
        <SectionTitle eyebrow="Project Features" title="Planned for comfort, security and convenience." center />
        <div className="mt-16 grid gap-px bg-gold/30 sm:grid-cols-2 lg:grid-cols-3">
          {list.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08} className="bg-ivory">
              <div className="group h-full p-9 transition duration-500 hover:bg-pearl">
                <Icon className="text-gold transition duration-500 group-hover:-translate-y-1" size={34} strokeWidth={1.2} />
                <h3 className="mt-6 text-2xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal/70">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section pt-0">
        <SectionTitle eyebrow="Parking and Mobility" title="Arrive easily. Park with ease." />
        <div className="mt-12"><TextColumns items={[['Covered Ground Parking','Independent car parking sits beneath the residential floors, arranged along a central driveway.'],['Basement Parking','A further parking floor below provides more car parking along with dedicated two-wheeler parking.'],['Separate Entries','The site plan shows entry and exit points, plus a separate entry to the basement parking.']]} /></div>
        <div className="mt-12 grid gap-8 md:grid-cols-2"><RevealImage src={IMG.ground} alt="Ground and parking floor plan" className="bg-pearl p-4" /><RevealImage src={IMG.basement} alt="Basement floor plan" className="bg-pearl p-4" /></div>
      </section>
      <section className="bg-beige">
        <div className="section grid gap-8 md:grid-cols-2">
          <RevealImage src={IMG.garden} alt="Landscaped frontage and stilt parking" className="aspect-[4/3]" caption="Landscaped frontage and covered parking" />
          <RevealImage src={IMG.aerialTerrace} alt="Aerial view with terrace landscape" className="aspect-[4/3]" caption="Terrace landscape as shown in the aerial render" />
        </div>
      </section>
      <ImageBand image={STOCK.balconies} title="Everyday living, made simple." text="Indicative imagery." />
    </PageTransition>
  )
}
