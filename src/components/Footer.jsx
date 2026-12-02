// import { Link } from 'react-router-dom'
// import { Phone, MapPin, MessageCircle, ArrowUp, ArrowUpRight, Building2 } from 'lucide-react'
// import { NAV, CONTACT, WHATSAPP_NUMBER, mapLink } from '../data/assets.js'

// const HIGHLIGHTS = ['1 BHK & 2 BHK Apartments', 'Two Residential Wings (A & B)', 'Landscaped Entrance & Open Spaces', 'Planned Parking & Circulation']

// export default function Footer() {
//   const year = new Date().getFullYear()
//   return (
//     <footer className="bg-charcoal text-white/80">
//       {/* CTA band */}
//       <div className="border-b border-white/10">
//         <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-14 md:flex-row md:items-center md:px-10">
//           <div>
//             <p className="eyebrow mb-3">Visit Us</p>
//             <h2 className="font-serif text-3xl leading-tight text-white md:text-4xl">Designed for Living. Crafted for Life.</h2>
//             <p className="mt-3 max-w-xl text-white/60">Speak to the DVP Developers team about the residences at Kirkatwadi, Pune.</p>
//           </div>
//           <div className="flex flex-wrap gap-4">
//             <a href={CONTACT.phoneHref} className="btn-gold"><Phone size={16} /> Call Now</a>
//             <Link to="/contact" className="btn-line-light">Enquire Online</Link>
//           </div>
//         </div>
//       </div>

//       {/* Main columns */}
//       <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 md:px-10 lg:grid-cols-12">
//         <div className="lg:col-span-3">
//           <Link to="/" className="inline-block leading-none">
//             <span className="block font-serif text-3xl font-semibold tracking-[0.18em] text-white">DVP</span>
//             <span className="block text-[10px] uppercase tracking-[0.5em] text-gold">Developers</span>
//           </Link>
//           <p className="mt-6 max-w-xs leading-relaxed text-white/60">A thoughtfully planned residential destination at Kirkatwadi, Pune, with contemporary architecture and practical homes.</p>
//           <ul className="mt-6 space-y-2 text-sm text-white/70">
//             {HIGHLIGHTS.map((h) => (
//               <li key={h} className="flex items-start gap-2"><Building2 size={14} className="mt-1 shrink-0 text-gold" /> {h}</li>
//             ))}
//           </ul>
//         </div>

//         <div className="lg:col-span-2">
//           <p className="eyebrow mb-5">Explore</p>
//           <ul className="space-y-3 text-sm">
//             {NAV.map((n) => <li key={n.to}><Link className="link-u transition hover:text-gold" to={n.to}>{n.label}</Link></li>)}
//           </ul>
//         </div>

//         <div className="lg:col-span-4">
//           <p className="eyebrow mb-5">Our Offices</p>
//           <div className="space-y-7">
//             {CONTACT.offices.map((o) => (
//               <address key={o.label} className="not-italic">
//                 <p className="mb-2 font-serif text-xl text-white">{o.label}</p>
//                 <p className="flex items-start gap-3 text-sm leading-relaxed text-white/65">
//                   <MapPin size={16} className="mt-1 shrink-0 text-gold" />
//                   <span>{o.lines.map((l, i) => <span key={i} className="block">{l}</span>)}</span>
//                 </p>
//                 <a href={mapLink(o.map)} target="_blank" rel="noreferrer" className="mt-2 ml-7 inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-gold transition hover:text-white">
//                   Get Directions <ArrowUpRight size={13} />
//                 </a>
//               </address>
//             ))}
//           </div>
//         </div>

//         <div className="lg:col-span-3">
//           <p className="eyebrow mb-5">Get in Touch</p>
//           <a href={CONTACT.phoneHref} className="group flex items-center gap-4">
//             <span className="grid h-12 w-12 place-items-center border border-gold/60 text-gold transition group-hover:bg-gold group-hover:text-charcoal"><Phone size={18} strokeWidth={1.5} /></span>
//             <span>
//               <span className="block text-[11px] uppercase tracking-[0.25em] text-white/50">Call us</span>
//               <span className="block font-serif text-2xl text-white">{CONTACT.phone}</span>
//             </span>
//           </a>
//           {WHATSAPP_NUMBER && (
//             <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello DVP Developers, I would like to enquire about the Kirkatwadi project.')}`} target="_blank" rel="noreferrer" className="group mt-5 flex items-center gap-4">
//               <span className="grid h-12 w-12 place-items-center border border-gold/60 text-gold transition group-hover:bg-gold group-hover:text-charcoal"><MessageCircle size={18} strokeWidth={1.5} /></span>
//               <span>
//                 <span className="block text-[11px] uppercase tracking-[0.25em] text-white/50">WhatsApp</span>
//                 <span className="block text-white">Chat with our team</span>
//               </span>
//             </a>
//           )}
//           <Link to="/contact" className="btn-line-light mt-8">Send an Enquiry</Link>
//         </div>
//       </div>

//       {/* Bottom bar */}
//       <div className="border-t border-white/10">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center text-[11px] uppercase tracking-[0.2em] text-white/50 md:flex-row md:px-10 md:text-left">
//           <p>© {year} DVP Developers. All rights reserved.</p>
//           <p className="max-w-xl normal-case tracking-normal text-white/40">Images and plans are architectural presentations and are indicative.</p>
//           <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-2 transition hover:text-gold" aria-label="Back to top">
//             Back to top <ArrowUp size={14} />
//           </button>
//         </div>
//       </div>
//     </footer>
//   )
// }
import { Link } from 'react-router-dom'
import { Phone, MapPin, MessageCircle, ArrowUp, ArrowUpRight, Building2 } from 'lucide-react'
import { NAV, CONTACT, WHATSAPP_NUMBER, mapLink } from '../data/assets.js'

const HIGHLIGHTS = ['1 BHK & 2 BHK Apartments', 'Two Residential Wings (A & B)', 'Landscaped Entrance & Open Spaces', 'Planned Parking & Circulation']

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-charcoal text-white/80">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-14 md:flex-row md:items-center md:px-10">
          <div>
            <p className="eyebrow mb-3">Visit Us</p>
            <h2 className="font-serif text-3xl leading-tight text-white md:text-4xl">Designed for Living. Crafted for Life.</h2>
            <p className="mt-3 max-w-xl text-white/60">Speak to the DVP Developers team about the residences at Kirkatwadi, Pune.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={CONTACT.phoneHref} className="btn-gold"><Phone size={16} /> Call Now</a>
            <Link to="/contact" className="btn-line-light">Enquire Online</Link>
          </div>
        </div>
      </div>

      {/* Main columns */}
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Link to="/" className="inline-block leading-none">
            <span className="block font-serif text-3xl font-semibold tracking-[0.18em] text-white">DVP</span>
            <span className="block text-[10px] uppercase tracking-[0.5em] text-gold">Developers</span>
          </Link>
          <p className="mt-6 max-w-xs leading-relaxed text-white/60">A thoughtfully planned residential destination at Kirkatwadi, Pune, with contemporary architecture and practical homes.</p>
          <ul className="mt-6 space-y-2 text-sm text-white/70">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-start gap-2"><Building2 size={14} className="mt-1 shrink-0 text-gold" /> {h}</li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="eyebrow mb-5">Explore</p>
          <ul className="space-y-3 text-sm">
            {NAV.map((n) => <li key={n.to}><Link className="link-u transition hover:text-gold" to={n.to}>{n.label}</Link></li>)}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <p className="eyebrow mb-5">Our Offices</p>
          <div className="space-y-7">
            {CONTACT.offices.map((o) => (
              <address key={o.label} className="not-italic">
                <p className="mb-2 font-serif text-xl text-white">{o.label}</p>
                <p className="flex items-start gap-3 text-sm leading-relaxed text-white/65">
                  <MapPin size={16} className="mt-1 shrink-0 text-gold" />
                  <span>{o.lines.map((l, i) => <span key={i} className="block">{l}</span>)}</span>
                </p>
                <a href={mapLink(o.map)} target="_blank" rel="noreferrer" className="mt-2 ml-7 inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] text-gold transition hover:text-white">
                  Get Directions <ArrowUpRight size={13} />
                </a>
              </address>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="eyebrow mb-5">Get in Touch</p>
          <a href={CONTACT.phoneHref} className="group flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center border border-gold/60 text-gold transition group-hover:bg-gold group-hover:text-charcoal"><Phone size={18} strokeWidth={1.5} /></span>
            <span>
              <span className="block text-[11px] uppercase tracking-[0.25em] text-white/50">Call us</span>
              <span className="block font-serif text-2xl text-white">{CONTACT.phone}</span>
            </span>
          </a>
          {WHATSAPP_NUMBER && (
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello DVP Developers, I would like to enquire about the Kirkatwadi project.')}`} target="_blank" rel="noreferrer" className="group mt-5 flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center border border-gold/60 text-gold transition group-hover:bg-gold group-hover:text-charcoal"><MessageCircle size={18} strokeWidth={1.5} /></span>
              <span>
                <span className="block text-[11px] uppercase tracking-[0.25em] text-white/50">WhatsApp</span>
                <span className="block text-white">Chat with our team</span>
              </span>
            </a>
          )}
          <Link to="/contact" className="btn-line-light mt-8">Send an Enquiry</Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center text-[11px] uppercase tracking-[0.2em] text-white/50 md:flex-row md:px-10 md:text-left">
          <p>© {year} DVP Developers. All rights reserved.</p>
          <p className="max-w-xl normal-case tracking-normal text-white/40">Images and plans are architectural presentations and are indicative.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-2 transition hover:text-gold" aria-label="Back to top">
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}