import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { IMG } from '../data/assets.js'

export default function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '60%'])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const lines = ['Designed for Living.', 'Crafted for Life.']
  return (
    <section ref={ref} className="relative flex h-[100svh] min-h-[620px] items-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={IMG.aerialEntry} alt="DVP Developers residential project, Kirkatwadi, Pune" className="hero-zoom h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/35 to-charcoal/10" />
      <motion.div style={{ y: textY, opacity: fade }} className="relative mx-auto w-full max-w-7xl px-6 pt-16 md:px-10">
        <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.9 }} className="mb-5 flex items-center gap-4 text-xs uppercase tracking-[0.5em] text-gold"><span className="h-px w-10 bg-gold" />DVP Developers</motion.p>
        <h1 className="max-w-3xl text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden"><motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.5 + i * 0.25, duration: 1, ease: [0.22, 1, 0.36, 1] }}>{l}</motion.span></span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 1 }} className="mt-6 max-w-lg leading-relaxed text-white/85">A thoughtfully planned residential destination at Kirkatwadi, Pune.</motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.9 }} className="mt-10 flex flex-wrap gap-4">
          <Link to="/about" className="btn-gold">Explore Project</Link>
          <Link to="/floor-plans" className="btn-line-light">View Floor Plans</Link>
        </motion.div>
      </motion.div>
      <motion.div style={{ opacity: fade }} animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80"><ChevronDown /></motion.div>
    </section>
  )
}
