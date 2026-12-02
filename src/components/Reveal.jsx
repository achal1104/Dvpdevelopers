import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

// Image with a curtain-style reveal. The observed wrapper is never clipped, so it always triggers.
const figV = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } } }
const imgV = { hidden: { clipPath: 'inset(0 0 100% 0)', scale: 1.08 }, show: { clipPath: 'inset(0 0 0% 0)', scale: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } } }
export function RevealImage({ src, alt, className = '', onClick, caption }) {
  return (
    <motion.figure variants={figV} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
      className={`group relative overflow-hidden bg-beige ${onClick ? 'cursor-zoom-in' : ''} ${className}`} onClick={onClick}>
      <motion.img variants={imgV} src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/60 to-transparent p-5 text-sm tracking-wide text-white opacity-0 transition duration-500 group-hover:opacity-100">{caption}</figcaption>
      )}
    </motion.figure>
  )
}

export function SectionTitle({ eyebrow, title, children, center }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="text-4xl leading-tight md:text-5xl">{title}</h2>
      <span className={`gold-rule mt-6 ${center ? 'mx-auto' : ''}`} />
      {children && <p className="mt-6 leading-relaxed text-charcoal/75">{children}</p>}
    </Reveal>
  )
}

// <img> that falls back to a local project image if the remote one fails
export function FallbackImg({ item, className = '', ...rest }) {
  const src = typeof item === 'string' ? item : item.src
  return <img src={src} alt={item.alt || ''} loading="lazy" className={className} onError={(e) => { if (item.fallback && e.currentTarget.src !== item.fallback) e.currentTarget.src = item.fallback }} {...rest} />
}

function Words({ text, className }) {
  return (
    <h1 className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom" aria-hidden="true">
          <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.25 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
        </span>
      ))}
    </h1>
  )
}

export function ParallaxImg({ item, className = '', strength = 12 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])
  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute -inset-[20%]"><FallbackImg item={item} className="h-full w-full object-cover" /></motion.div>
    </div>
  )
}

export function PageHeader({ eyebrow, title, text, image }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  return (
    <section ref={ref} className="relative flex h-[68vh] min-h-[460px] items-end overflow-hidden bg-charcoal">
      <motion.div style={{ y }} className="absolute inset-0"><FallbackImg item={image} className="hero-zoom h-full w-full object-cover" loading="eager" /></motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/35 to-charcoal/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-charcoal/30" />
      <motion.div style={{ opacity: fade }} className="relative mx-auto w-full max-w-7xl px-6 pb-14 md:px-10 md:pb-20">
        <motion.nav aria-label="Breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-6 text-[11px] uppercase tracking-[0.25em] text-white/70">
          <Link to="/" className="transition hover:text-white">Home</Link> <span className="mx-2 text-gold">/</span> <span className="text-white">{eyebrow}</span>
        </motion.nav>
        <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="mb-4 flex items-center gap-4 text-xs uppercase tracking-luxe text-[#E6C990] [text-shadow:0_1px_10px_rgba(0,0,0,.5)]"><span className="h-px w-12 bg-[#E6C990]" />{eyebrow}</motion.p>
        <Words text={title} className="max-w-3xl text-4xl leading-tight text-white [text-shadow:0_2px_24px_rgba(0,0,0,.35)] sm:text-5xl md:text-6xl" />
        <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 0.9 }} className="mt-6 block h-px w-24 origin-left bg-gold" />
        {text && <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }} className="mt-5 max-w-2xl leading-relaxed text-white/90">{text}</motion.p>}
      </motion.div>
    </section>
  )
}

// Full-width image band with a short statement
export function ImageBand({ image, title, text }) {
  return (
    <section className="relative flex min-h-[380px] items-center overflow-hidden bg-charcoal">
      <ParallaxImg item={image} />
      <div className="absolute inset-0 bg-charcoal/55" />
      <Reveal className="relative mx-auto max-w-3xl px-6 py-20 text-center text-white">
        <h2 className="text-3xl md:text-5xl">{title}</h2>
        {text && <p className="mt-5 leading-relaxed text-white/85">{text}</p>}
      </Reveal>
    </section>
  )
}

export function TextColumns({ items }) {
  return (
    <div className="grid gap-12 md:grid-cols-3">
      {items.map(([t, d], i) => (
        <Reveal key={t} delay={i * 0.1}>
          <span className="gold-rule mb-5" />
          <h3 className="text-2xl">{t}</h3>
          <p className="mt-3 leading-relaxed text-charcoal/70">{d}</p>
        </Reveal>
      ))}
    </div>
  )
}
