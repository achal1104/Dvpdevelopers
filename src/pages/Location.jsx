import PageTransition from '../components/PageTransition.jsx'
import { PageHeader, Reveal, RevealImage, SectionTitle, ImageBand } from '../components/Reveal.jsx'
import { MapPin, Route, Trees } from 'lucide-react'
import { IMG, HERO, STOCK } from '../data/assets.js'

export default function Location() {
  return (
    <PageTransition title="Location" description="DVP Developers residential project at Kirkatwadi, Pune, Maharashtra: location, surroundings and road access from the site plan.">
      <PageHeader eyebrow="Location" title="Kirkatwadi, Pune, Maharashtra." text="A residential address with direct access from existing roads on more than one side of the site." image={{ src: HERO.location }} />
      <section className="section grid gap-14 lg:grid-cols-3">
        {[
          { icon: MapPin, t: 'Location Introduction', d: 'The project is proposed at Kirkatwadi, Pune, within the state of Maharashtra. The site is planned as a single residential development with two wings.' },
          { icon: Trees, t: 'Project Surroundings', d: 'The aerial renders show the building set among mature greenery, with planted edges and open land around the site.' },
          { icon: Route, t: 'Road Access', d: 'The site plan shows existing roads along the front, the rear and the side of the plot, with a strip reserved for road widening. Entry and exit points are provided at both ends, along with a separate entry to basement parking and a services access.' }
        ].map(({ icon: Icon, t, d }, i) => (
          <Reveal key={t} delay={i * 0.1}>
            <Icon className="text-gold" size={34} strokeWidth={1.2} />
            <h3 className="mt-5 text-2xl">{t}</h3>
            <p className="mt-3 leading-relaxed text-charcoal/70">{d}</p>
          </Reveal>
        ))}
      </section>

      <section className="bg-beige">
        <div className="section">
          <SectionTitle eyebrow="Location Map" title="Find us on the map." />
          <Reveal className="mt-12 overflow-hidden border border-gold/40 bg-pearl p-3">
            <iframe title="Kirkatwadi, Pune map" loading="lazy" className="h-[460px] w-full border-0" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Kirkatwadi%2C%20Pune%2C%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed" />
          </Reveal>
          <p className="mt-4 text-sm text-charcoal/60">Map shows the general area of Kirkatwadi. Please refer to the site plan for exact access.</p>
        </div>
      </section>

      <section className="section">
        <SectionTitle eyebrow="Site Plan" title="Access, as drawn." />
        <RevealImage src={IMG.site} alt="Site layout with road access" className="mx-auto mt-12 max-w-3xl bg-pearl p-4" />
      </section>
      <section className="bg-beige"><div className="section grid gap-8 md:grid-cols-2"><RevealImage src={IMG.aerialEntry} alt="Entrance and approach" className="aspect-[4/3]" caption="Entrance and approach" /><RevealImage src={IMG.garden} alt="Frontage" className="aspect-[4/3]" caption="Landscaped frontage" /></div></section>
      <ImageBand image={STOCK.skyline} title="A calm address in Kirkatwadi." text="Indicative imagery." />
    </PageTransition>
  )
}
