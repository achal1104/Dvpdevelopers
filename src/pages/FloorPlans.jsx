import { useState } from 'react'
import PageTransition from '../components/PageTransition.jsx'
import ImageLightbox from '../components/ImageLightbox.jsx'
import FloorPlanCard from '../components/FloorPlanCard.jsx'
import { PageHeader, Reveal, SectionTitle, ImageBand, TextColumns, FallbackImg } from '../components/Reveal.jsx'
import { Expand } from 'lucide-react'
import { IMG, STOCK } from '../data/assets.js'

const items = [
  { src: IMG.bhk1, title: '1 BHK Apartment Plan' },
  { src: IMG.bhk2, title: '2 BHK Apartment Plan' },
  { src: IMG.wingA, title: 'A Wing: Typical Floor Plan' },
  { src: IMG.wingB, title: 'B Wing: Typical Floor Plan' }
]

const one = [
  ['Entrance Lobby', 'A private lobby at the door gives each home a defined, sheltered entry.'],
  ['Living Room', 'An open living space that connects to the kitchen and the balcony.'],
  ['Bedroom', 'A comfortable bedroom with its own window and access to the bathroom.'],
  ['Kitchen', 'A well-organised kitchen with platform, sink and cooking zone.'],
  ['Bathroom', 'A bathroom placed beside the bedroom for convenient use.'],
  ['WC', 'A separate WC close to the living area.'],
  ['Balcony', 'A balcony opening from the living room for light and air.']
]
const two = [
  ['Entrance Lobby', 'A private lobby at the door marks the transition into the home.'],
  ['Living and Dining', 'A long, combined living and dining space that anchors the home.'],
  ['Bedrooms', 'Two bedrooms placed away from the living zone for privacy.'],
  ['Kitchen', 'A kitchen directly connected to the dining area.'],
  ['Dry Balcony', 'A service balcony beside the kitchen for utility needs.'],
  ['Toilets', 'Two toilets serving the bedrooms and common areas.'],
  ['Balcony', 'A balcony opening from the living space.']
]

function Spaces({ list }) {
  return (
    <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {list.map(([t, d]) => (
        <li key={t} className="border-l border-gold pl-4">
          <p className="font-serif text-xl">{t}</p>
          <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{d}</p>
        </li>
      ))}
    </ul>
  )
}

function PlanBlock({ id, eyebrow, title, intro, list, image, onOpen, flip }) {
  return (
    <section id={id} className="grid items-start gap-12 py-20 lg:grid-cols-2">
      <Reveal className={flip ? 'lg:order-2' : ''}>
        <button onClick={onOpen} className="group relative block w-full cursor-zoom-in border border-gold/30 bg-pearl p-6 md:p-10" aria-label={`Open ${title}`}>
          <img src={image} alt={title} loading="lazy" className="mx-auto max-h-[640px] w-auto object-contain transition duration-700 group-hover:scale-[1.03]" />
          <span className="absolute right-4 top-4 flex items-center gap-2 bg-charcoal/80 px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-white opacity-0 transition group-hover:opacity-100"><Expand size={14} /> Open Viewer</span>
        </button>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="text-4xl md:text-5xl">{title}</h2>
        <span className="gold-rule mt-6" />
        <p className="mt-6 leading-relaxed text-charcoal/75">{intro}</p>
        <Spaces list={list} />
      </Reveal>
    </section>
  )
}

export default function FloorPlans() {
  const [idx, setIdx] = useState(null)
  const [wing, setWing] = useState('A')
  const wingImg = wing === 'A' ? IMG.wingA : IMG.wingB
  return (
    <PageTransition title="Floor Plans" description="Original 1 BHK and 2 BHK apartment plans and typical floor plans of the A Wing and B Wing at the DVP Developers residential project, Kirkatwadi, Pune.">
      <PageHeader eyebrow="Floor Plans" title="Every room, thoughtfully placed." text="The original architectural drawings, presented as supplied. Click any plan to zoom, drag and view it fullscreen." image={STOCK.living} />
      <section className="section">
        <SectionTitle eyebrow="Planning Principles" title="Homes planned around how you live." center />
        <div className="mt-14"><TextColumns items={[['Private Entrance Lobby','Every home opens through its own small lobby, giving a sheltered threshold before the living space.'],['Efficient Zoning','Living, kitchen and bedroom zones are grouped so that circulation inside the home stays short and simple.'],['Shared Core','Lifts, stairs and service ducts sit together at the heart of each wing, close to every front door.']]} /></div>
      </section>
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <section className="py-20 md:py-28">
          <SectionTitle eyebrow="A. Apartment Configurations" title="Two home types, one clear idea." center />
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <FloorPlanCard image={IMG.bhk1} title="1 BHK Apartment" text="Efficient planning for a comfortable single-bedroom home." to="#one" cta="Explore 1 BHK" onImageClick={() => setIdx(0)} />
            <FloorPlanCard image={IMG.bhk2} title="2 BHK Apartment" text="A generous living and dining space with two bedrooms." to="#two" cta="Explore 2 BHK" onImageClick={() => setIdx(1)} />
          </div>
        </section>

        <PlanBlock id="one" eyebrow="B. 1 BHK Floor Plan" title="1 BHK Apartment" intro="A compact home where every space has a purpose. The plan below is the original architectural drawing." list={one} image={IMG.bhk1} onOpen={() => setIdx(0)} />
        <div className="border-t border-gold/20" />
        <PlanBlock id="two" eyebrow="C. 2 BHK Floor Plan" title="2 BHK Apartment" intro="A larger home built around a long living and dining room, with two bedrooms kept at a calm distance. The plan below is the original architectural drawing." list={two} image={IMG.bhk2} onOpen={() => setIdx(1)} flip />
        <div className="border-t border-gold/20" />

        <section id="wings" className="py-20 md:py-28">
          <SectionTitle eyebrow="D. Wing-wise Floor Plans" title="Typical floor, wing by wing." />
          <div className="mt-10 flex gap-3">
            {['A', 'B'].map((w) => (
              <button key={w} onClick={() => setWing(w)} className={`border px-7 py-3 text-xs uppercase tracking-[0.22em] transition ${wing === w ? 'border-gold bg-gold' : 'border-gold/40 hover:border-gold'}`}>{w} Wing, Typical Floor Plan</button>
            ))}
          </div>
          <button onClick={() => setIdx(wing === 'A' ? 2 : 3)} className="group mt-8 block w-full cursor-zoom-in border border-gold/30 bg-pearl p-4 md:p-8" aria-label={`Open ${wing} Wing plan`}>
            <img key={wing} src={wingImg} alt={`${wing} Wing typical floor plan`} loading="lazy" className="mx-auto max-h-[90vh] w-auto object-contain transition duration-700 group-hover:scale-[1.02]" />
          </button>
          <p className="mt-5 max-w-3xl border-l-2 border-gold pl-5 leading-relaxed text-charcoal/75">
            {wing === 'A' ? 'The A Wing groups 1 BHK and 2 BHK homes on either side of a central passage, served by lift lobbies and a stair core.' : 'The B Wing follows the same planning idea, with homes on both sides of a central passage and its own lift lobby and stair core.'}
          </p>
        </section>

        <section className="mb-24 grid gap-6 md:grid-cols-2">
          <div className="overflow-hidden bg-beige"><FallbackImg item={STOCK.light} className="aspect-[4/3] w-full object-cover" /></div>
          <div className="overflow-hidden bg-beige"><FallbackImg item={STOCK.glass} className="aspect-[4/3] w-full object-cover" /></div>
          <p className="text-sm text-charcoal/60 md:col-span-2">Indicative lifestyle imagery. Final interiors may vary; refer to the plans above for layouts.</p>
        </section>

        <section id="viewer" className="mb-24 border border-gold/30 bg-beige p-10 text-center md:p-16">
          <h2 className="text-3xl md:text-4xl">E. Interactive Floor Plan Viewer</h2>
          <p className="mx-auto mt-4 max-w-xl text-charcoal/75">Open any drawing in a large viewer. Zoom with the buttons or mouse wheel, drag to pan, and go fullscreen for a sharper reading.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {items.map((it, i) => <button key={it.title} className="btn-line" onClick={() => setIdx(i)}>{it.title}</button>)}
          </div>
        </section>
      </div>
      <ImageLightbox items={items} index={idx} onChange={setIdx} />
    </PageTransition>
  )
}
