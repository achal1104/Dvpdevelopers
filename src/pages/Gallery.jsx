import PageTransition from '../components/PageTransition.jsx'
import GalleryGrid from '../components/GalleryGrid.jsx'
import { PageHeader, ImageBand } from '../components/Reveal.jsx'
import { IMG, HERO, STOCK, GALLERY } from '../data/assets.js'

export default function Gallery() {
  return (
    <PageTransition title="Gallery" description="Building renders, aerial views, site layout and floor plans of the DVP Developers residential project at Kirkatwadi, Pune.">
      <PageHeader eyebrow="Gallery" title="The project, seen closely." text="Original architectural renders and drawings. Click any image for a full-screen view." image={{ src: HERO.sky }} />
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <GalleryGrid items={GALLERY} />
      </div>
      <ImageBand image={STOCK.clear} title="Come and see it in person." text="Speak to the DVP Developers team to learn more about the residences." />
    </PageTransition>
  )
}
