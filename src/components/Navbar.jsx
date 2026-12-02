// import { useEffect, useState } from 'react'
// import { NavLink, Link } from 'react-router-dom'
// import { Menu, X } from 'lucide-react'
// import { AnimatePresence, motion } from 'framer-motion'
// import { NAV } from '../data/assets.js'

// export default function Navbar() {
//   const [open, setOpen] = useState(false)
//   const [solid, setSolid] = useState(false)
//   useEffect(() => {
//     const on = () => setSolid(window.scrollY > 40)
//     on(); window.addEventListener('scroll', on, { passive: true })
//     return () => window.removeEventListener('scroll', on)
//   }, [])
//   useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])
//   const link = ({ isActive }) => `relative py-1 text-[11px] uppercase tracking-[0.22em] transition hover:text-gold ${isActive ? 'text-gold' : 'text-charcoal'}`
//   return (
//     <header style={{ paddingTop: 'env(safe-area-inset-top)' }} className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${solid || open ? 'bg-ivory/95 shadow-sm backdrop-blur' : 'bg-gradient-to-b from-ivory/90 to-transparent'}`}>
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
//         <Link to="/" onClick={() => setOpen(false)} className="leading-none">
//           <span className="block font-serif text-2xl font-semibold tracking-[0.18em]">DVP</span>
//           <span className="block text-[9px] uppercase tracking-[0.5em] text-gold">Developers</span>
//         </Link>
//         <nav className="hidden items-center gap-7 lg:flex">
//           {NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
//         </nav>
//         <button className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
//       </div>
//       <AnimatePresence>
//         {open && (
//           <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="max-h-[calc(100svh-70px)] overflow-y-auto border-t border-gold/30 bg-ivory lg:hidden">
//             <div className="flex flex-col gap-1 px-6 py-5">
//               {NAV.map((n, i) => (
//                 <motion.div key={n.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
//                   <NavLink to={n.to} end={n.to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `block border-b border-beige py-4 text-sm uppercase tracking-[0.2em] ${isActive ? 'text-gold' : ''}`}>{n.label}</NavLink>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.nav>
//         )}
//       </AnimatePresence>
//     </header>
//   )
// }
import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV } from '../data/assets.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])
  const onDark = !solid && !open
  const link = ({ isActive }) => `relative py-1 text-[11px] uppercase tracking-[0.22em] transition ${onDark ? 'hover:text-[#E6C990] [text-shadow:0_1px_8px_rgba(0,0,0,.45)]' : 'hover:text-gold'} ${isActive ? (onDark ? 'text-[#E6C990] font-normal' : 'text-gold') : (onDark ? 'text-white' : 'text-charcoal')}`
  return (
    <header style={{ paddingTop: 'env(safe-area-inset-top)' }} className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${onDark ? 'bg-gradient-to-b from-charcoal/75 via-charcoal/35 to-transparent text-white' : 'bg-ivory/95 text-charcoal shadow-sm backdrop-blur'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <Link to="/" onClick={() => setOpen(false)} className="leading-none">
          <span className="block font-serif text-2xl font-semibold tracking-[0.18em]">DVP</span>
          <span className={`block text-[9px] uppercase tracking-[0.5em] ${onDark ? 'text-[#E6C990]' : 'text-gold'}`}>Developers</span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
        </nav>
        <button className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="max-h-[calc(100svh-70px)] overflow-y-auto border-t border-gold/30 bg-ivory lg:hidden">
            <div className="flex flex-col gap-1 px-6 py-5">
              {NAV.map((n, i) => (
                <motion.div key={n.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <NavLink to={n.to} end={n.to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `block border-b border-beige py-4 text-sm uppercase tracking-[0.2em] ${isActive ? 'text-gold' : ''}`}>{n.label}</NavLink>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}