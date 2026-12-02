import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition.jsx'
import HeroSection from '../components/HeroSection.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import FloorPlanCard from '../components/FloorPlanCard.jsx'
import GalleryGrid from '../components/GalleryGrid.jsx'
import ImageLightbox from '../components/ImageLightbox.jsx'
import { Reveal, RevealImage, SectionTitle, ParallaxImg } from '../components/Reveal.jsx'
import Marquee from '../components/Marquee.jsx'
import { IMG, GALLERY } from '../data/assets.js'

const highlights = [
  { image: IMG.front, title: 'Contemporary Architecture', text: 'Clean vertical lines, deep window reveals and warm accent panels give the building a calm, modern character.' },
  { image: IMG.corner, title: 'Thoughtfully Designed Homes', text: 'Compact, well-organised one and two bedroom layouts with balconies and a private entrance lobby for each home.' },
  { image: IMG.aerialTerrace, title: 'Functional Living Spaces', text: 'Living, kitchen and bedroom zones are arranged efficiently so every room has a clear purpose.' },
  { image: IMG.aerialEntry, title: 'Landscaped Open Spaces', text: 'A planted open space above the entrance slab softens the approach and brings greenery to the front of the site.' },
  { image: IMG.garden, title: 'Organized Parking Layout', text: 'Covered stilt parking at ground level, supported by a dedicated basement parking floor.' },
  { image: IMG.front, title: 'Dedicated Entrance Plaza', text: 'A defined entrance plaza with a security cabin marks the arrival to the residences.' }
]

export default function Home() {
  const [idx, setIdx] = useState(null)
  const plans = [{ src: IMG.bhk1, title: '1 BHK Apartment' }, { src: IMG.bhk2, title: '2 BHK Apartment' }]
  return (
    <PageTransition title="Residential Project, Kirkatwadi, Pune" description="DVP Developers presents a thoughtfully planned residential destination at Kirkatwadi, Pune: contemporary architecture, practical layouts and organised open spaces.">
      <HeroSection />
      <Marquee />

      <section className="section grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Project Introduction" title="A residential address, thoughtfully composed.">
            The residential development at Kirkatwadi, Pune brings together contemporary building design, carefully planned homes and well-organised common spaces. Two residential wings rise above a landscaped entrance and a planned parking arrangement, creating a calm and functional community.
          </SectionTitle>
          <Reveal delay={0.2}><Link to="/about" className="btn-line mt-10">About the Project</Link></Reveal>
        </div>
        <RevealImage src={IMG.corner} alt="Building corner elevation" className="aspect-[4/3]" />
      </section>

      <section className="bg-beige">
        <div className="section">
          <SectionTitle eyebrow="Architectural Highlights" title="Designed with intent, in every detail." center />
          <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h, i) => <ProjectCard key={h.title} index={i} {...h} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionTitle eyebrow="Featured Floor Plans" title="Homes planned for everyday comfort." center />
        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <FloorPlanCard image={IMG.bhk1} title="1 BHK Apartment" text="Living room, bedroom, kitchen, bathroom, separate WC and a balcony, entered through a private lobby." onImageClick={() => setIdx(0)} />
          <FloorPlanCard image={IMG.bhk2} title="2 BHK Apartment" text="Living and dining, two bedrooms, kitchen with dry balcony, two toilets and a balcony." onImageClick={() => setIdx(1)} />
        </div>
      </section>

      <section className="bg-beige">
        <div className="section">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <SectionTitle eyebrow="Project Gallery" title="A first look at the building." />
            <Link to="/gallery" className="btn-line">Open Full Gallery</Link>
          </div>
          <GalleryGrid items={[GALLERY[0], GALLERY[1], GALLERY[6], GALLERY[7], GALLERY[2]]} showFilters={false} />
        </div>
      </section>

      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-charcoal">
        <ParallaxImg item={{ src: IMG.front }} />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/55 to-charcoal/75" />
        <div className="relative mx-auto my-20 w-[calc(100%-3rem)] max-w-4xl border border-gold/70 px-6 py-16 text-center text-white md:px-16 md:py-20">
          <Reveal>
            <p className="mb-5 text-xs uppercase tracking-[0.5em] text-gold">DVP Developers</p>
            <h2 className="text-4xl leading-tight md:text-6xl">Discover a Better Way to Live.</h2>
            <p className="mx-auto mt-5 max-w-lg text-white/85">A thoughtfully planned residential destination at Kirkatwadi, Pune.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/about" className="btn-gold">Explore the Project</Link>
              <Link to="/floor-plans" className="btn-line-light">View Floor Plans</Link>
            </div>
          </Reveal>
        </div>
      </section>
      <ImageLightbox items={plans} index={idx} onChange={setIdx} />
    </PageTransition>
  )
}
