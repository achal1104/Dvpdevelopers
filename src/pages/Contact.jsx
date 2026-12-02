// import PageTransition from '../components/PageTransition.jsx'
// import ContactForm from '../components/ContactForm.jsx'
// import { PageHeader, Reveal } from '../components/Reveal.jsx'
// import { MapPin, Phone, ArrowUpRight, Home as HomeIcon, MessagesSquare, KeyRound } from 'lucide-react'
// import { IMG, CONTACT, mapLink } from '../data/assets.js'

// const steps = [
//   [MessagesSquare, 'Share your details', 'Send us a short message about what you are looking for.'],
//   [HomeIcon, 'We get in touch', 'The DVP Developers team responds with information about the residences.'],
//   [KeyRound, 'Explore further', 'Review the plans and discuss the home that suits you.']
// ]

// export default function Contact() {
//   return (
//     <PageTransition title="Contact" description="Contact DVP Developers to enquire about the residential project at Kirkatwadi, Pune.">
//       <PageHeader eyebrow="Contact" title="Let's Discuss Your Future Home." text="Tell us what you are looking for and we will get back to you." image={{ src: IMG.corner }} />
//       <section className="section grid items-start gap-12 lg:grid-cols-5">
//         <Reveal className="lg:col-span-3"><ContactForm /></Reveal>
//         <aside className="space-y-8 lg:sticky lg:top-28 lg:col-span-2">
//           <Reveal>
//             <div className="relative overflow-hidden bg-charcoal text-white">
//               <img src={IMG.front} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50" />
//               <div className="relative p-8 md:p-10">
//                 <p className="eyebrow mb-3">DVP Developers</p>
//                 <h3 className="text-3xl leading-tight">Designed for Living. Crafted for Life.</h3>
//                 <p className="mt-5 flex items-start gap-3 text-white/85"><MapPin className="mt-1 shrink-0 text-gold" size={20} /> Residential Project, Kirkatwadi, Pune, Maharashtra</p>
//               </div>
//             </div>
//           </Reveal>
//           <Reveal delay={0.05}>
//             <div className="border border-gold/30 bg-pearl p-8">
//               <p className="eyebrow mb-5">Contact Details</p>
//               <a href={CONTACT.phoneHref} className="flex items-center gap-3 font-serif text-2xl transition hover:text-gold"><Phone size={20} className="text-gold" /> {CONTACT.phone}</a>
//               <div className="mt-6 space-y-6 border-t border-gold/30 pt-6">
//                 {CONTACT.offices.map((o) => (
//                   <address key={o.label} className="not-italic">
//                     <p className="font-serif text-xl">{o.label}</p>
//                     <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{o.lines.join(' ')}</p>
//                     <a href={mapLink(o.map)} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-gold">Get Directions <ArrowUpRight size={13} /></a>
//                   </address>
//                 ))}
//               </div>
//             </div>
//           </Reveal>
//           <Reveal delay={0.1}>
//             <p className="eyebrow mb-5">What happens next</p>
//             <ul className="space-y-6">
//               {steps.map(([Icon, t, d]) => (
//                 <li key={t} className="flex gap-4">
//                   <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/60 text-gold"><Icon size={18} strokeWidth={1.4} /></span>
//                   <span><span className="block font-serif text-xl">{t}</span><span className="text-sm leading-relaxed text-charcoal/70">{d}</span></span>
//                 </li>
//               ))}
//             </ul>
//           </Reveal>
//         </aside>
//       </section>
//     </PageTransition>
//   )
// }
import PageTransition from '../components/PageTransition.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { PageHeader, Reveal } from '../components/Reveal.jsx'
import { MapPin, Phone, ArrowUpRight, Home as HomeIcon, MessagesSquare, KeyRound } from 'lucide-react'
import { IMG, CONTACT, mapLink } from '../data/assets.js'

const steps = [
  [MessagesSquare, 'Share your details', 'Send us a short message about what you are looking for.'],
  [HomeIcon, 'We get in touch', 'The DVP Developers team responds with information about the residences.'],
  [KeyRound, 'Explore further', 'Review the plans and discuss the home that suits you.']
]

export default function Contact() {
  return (
    <PageTransition title="Contact" description="Contact DVP Developers to enquire about the residential project at Kirkatwadi, Pune.">
      <PageHeader eyebrow="Contact" title="Let's Discuss Your Future Home." text="Tell us what you are looking for and we will get back to you." image={{ src: IMG.corner }} />
      <section className="section grid items-start gap-12 lg:grid-cols-5">
        <Reveal className="lg:col-span-3"><ContactForm /></Reveal>
        <aside className="space-y-8 lg:sticky lg:top-28 lg:col-span-2">
          <Reveal>
            <div className="relative overflow-hidden bg-charcoal text-white">
              <img src={IMG.front} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50" />
              <div className="relative p-8 md:p-10">
                <p className="eyebrow mb-3">DVP Developers</p>
                <h3 className="text-3xl leading-tight">Designed for Living. Crafted for Life.</h3>
                <p className="mt-5 flex items-start gap-3 text-white/85"><MapPin className="mt-1 shrink-0 text-gold" size={20} /> Residential Project, Kirkatwadi, Pune, Maharashtra</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="border border-gold/30 bg-pearl p-8">
              <p className="eyebrow mb-5">Contact Details</p>
              <a href={CONTACT.phoneHref} className="flex items-center gap-3 font-serif text-2xl transition hover:text-gold"><Phone size={20} className="text-gold" /> {CONTACT.phone}</a>
              <div className="mt-6 space-y-6 border-t border-gold/30 pt-6">
                {CONTACT.offices.map((o) => (
                  <address key={o.label} className="not-italic">
                    <p className="font-serif text-xl">{o.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{o.lines.join(' ')}</p>
                    <a href={mapLink(o.map)} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-gold">Get Directions <ArrowUpRight size={13} /></a>
                  </address>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mb-5">What happens next</p>
            <ul className="space-y-6">
              {steps.map(([Icon, t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/60 text-gold"><Icon size={18} strokeWidth={1.4} /></span>
                  <span><span className="block font-serif text-xl">{t}</span><span className="text-sm leading-relaxed text-charcoal/70">{d}</span></span>
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>
      </section>
    </PageTransition>
  )
}