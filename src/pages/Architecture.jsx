import { useState } from 'react'
import PageTransition from '../components/PageTransition.jsx'
import ImageLightbox from '../components/ImageLightbox.jsx'
import { PageHeader, Reveal, ImageBand, TextColumns } from '../components/Reveal.jsx'
import { IMG, HERO, STOCK } from '../data/assets.js'

const sections = [
  { id: 'site', title: 'Overall Site Layout', caption: 'The site plan shows both wings arranged along a central spine, with driveways on all sides, the entrance plaza, the landscaped open space, the services area and the entry to basement parking.', image: IMG.site, plan: true },
  { id: 'a', title: 'A Wing', caption: 'Typical floor of the A Wing: 1 BHK and 2 BHK homes on both sides of a central passage, with lift lobbies, stairs and ducts at its heart.', image: IMG.wingA, plan: true },
  { id: 'b', title: 'B Wing', caption: 'Typical floor of the B Wing: a similar arrangement of homes around a central passage, with its own lifts and stair core.', image: IMG.wingB, plan: true },
  { id: 'ground', title: 'Ground and Parking Floor', caption: 'Covered independent car parking is organised on either side of a central driveway, with lift and stair cores, an entrance lobby, society office, electrical room and toilets.', image: IMG.ground, plan: true },
  { id: 'base', title: 'Basement Parking Layout', caption: 'The basement provides further car parking together with a large allocation of two-wheeler parking, wide internal driveways, lift and stair access and a services area.', image: IMG.basement, plan: true },
  { id: 'ext', title: 'Building Exterior', caption: 'Tall vertical fins, deep recesses and warm accent panels give the elevation a refined, contemporary look.', image: IMG.corner },
  { id: 'ext2', title: 'Elevation and Frontage', caption: 'The building sits above a covered parking level, with a landscaped edge along the approach.', image: IMG.front },
  { id: 'plaza', title: 'Entrance Plaza and Open Space', caption: 'An entrance plaza and a planted open space over the entrance slab welcome residents and visitors.', image: IMG.aerialEntry },
  { id: 'open', title: 'Open Space Planning', caption: 'The aerial view reveals landscaped terrace areas at the top of the building and the green surroundings of the site.', image: IMG.aerialTerrace }
]

export default function Architecture() {
  const [idx, setIdx] = useState(null)
  const items = sections.map((s) => ({ src: s.image, title: s.title }))
  return (
    <PageTransition title="Architecture" description="Site layout, A Wing and B Wing designs, parking floors, building exteriors, entrance plaza and open space planning for the DVP Developers project at Kirkatwadi, Pune.">
      <PageHeader eyebrow="Architecture" title="Drawn with precision. Designed to be lived in." text="Explore the original architectural drawings and renders. Click any image to open it in the viewer." image={{ src: HERO.facade }} />
      <section className="section">
        <Reveal className="max-w-2xl"><p className="eyebrow mb-4">Design Approach</p><h2 className="text-4xl md:text-5xl">Architecture that keeps things simple.</h2><span className="gold-rule mt-6" /></Reveal>
        <div className="mt-12"><TextColumns items={[['Facade','Tall vertical fins, deep window reveals and warm accent panels create rhythm across the elevation without ornament.'],['Raised Residences','Homes are lifted above a covered parking level, keeping vehicles organised and the frontage open and green.'],['Clear Circulation','A central passage on each floor, lift lobbies, stair cores and wide driveways keep movement easy to follow.']]} /></div>
      </section>
      <div className="mx-auto max-w-7xl space-y-24 px-6 py-20 md:px-10 md:py-28">
        {sections.map((s, i) => (
          <Reveal key={s.id}>
            <section id={s.id}>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-3xl md:text-4xl">{s.title}</h2>
                <span className="eyebrow">{String.fromCharCode(65 + i)}</span>
              </div>
              <button onClick={() => setIdx(i)} className={`group relative block w-full cursor-zoom-in overflow-hidden ${s.plan ? 'bg-pearl p-4 md:p-8' : 'bg-beige'}`} aria-label={`Open ${s.title}`}>
                <img src={s.image} alt={s.title} loading="lazy" className={`mx-auto w-full transition duration-[1200ms] group-hover:scale-[1.02] ${s.plan ? 'max-h-[85vh] object-contain' : 'object-cover'}`} />
              </button>
              <p className="mt-5 max-w-3xl border-l-2 border-gold pl-5 leading-relaxed text-charcoal/75">{s.caption}</p>
            </section>
          </Reveal>
        ))}
      </div>
      <ImageBand image={STOCK.pattern} title="A rhythm of balconies and light." text="Indicative architectural imagery. Project drawings and renders above are the primary reference." />
      <ImageLightbox items={items} index={idx} onChange={setIdx} />
    </PageTransition>
  )
}
