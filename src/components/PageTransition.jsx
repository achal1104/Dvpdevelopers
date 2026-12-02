import { motion } from 'framer-motion'
import { useEffect } from 'react'

export default function PageTransition({ title, description, children }) {
  useEffect(() => {
    document.title = `${title} | DVP Developers, Kirkatwadi, Pune`
    let m = document.querySelector('meta[name="description"]')
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m) }
    m.content = description
  }, [title, description])
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}
