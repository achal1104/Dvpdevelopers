import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, MessageCircle, CheckCircle2, ShieldCheck } from 'lucide-react'
import { WHATSAPP_NUMBER } from '../data/assets.js'

const empty = { name: '', email: '', mobile: '', interest: '', message: '' }
const INTERESTS = ['1 BHK Apartment', '2 BHK Apartment', 'Not sure yet']

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (!/^[+]?[0-9\s-]{10,15}$/.test(v.mobile.trim())) e.mobile = 'Please enter a valid mobile number.'
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (a short sentence is enough).'
  return e
}

const input = 'w-full border bg-ivory px-4 py-3.5 text-charcoal placeholder-charcoal/40 outline-none transition focus:border-gold focus:bg-white focus:ring-4 focus:ring-gold/20'

export default function ContactForm() {
  const [v, setV] = useState(empty)
  const [err, setErr] = useState({})
  const [done, setDone] = useState(false)
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }) }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(v)
    setErr(found)
    if (Object.keys(found).length) return
    // TODO: connect to your backend / form service here (e.g. fetch('/api/enquiry', { method: 'POST', body: JSON.stringify(v) }))
    setDone(true); setV(empty)
  }
  const Field = ({ k, label, children, className = '' }) => (
    <div className={className}>
      <label htmlFor={k} className="mb-2 block text-[11px] uppercase tracking-[0.25em] text-gold">{label}</label>
      {children}
      <AnimatePresence>{err[k] && <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 text-xs text-red-700">{err[k]}</motion.p>}</AnimatePresence>
    </div>
  )
  const cls = (k) => `${input} ${err[k] ? 'border-red-500/70' : 'border-charcoal/20'}`

  return (
    <div className="border border-gold/30 bg-pearl p-6 shadow-[0_30px_60px_-30px_rgba(41,41,41,.25)] sm:p-10 md:p-12">
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }}><CheckCircle2 className="mx-auto text-gold" size={56} strokeWidth={1.2} /></motion.div>
            <h3 className="mt-6 text-3xl">Thank you for your enquiry.</h3>
            <p className="mt-3 text-charcoal/70">The DVP Developers team will get in touch with you shortly.</p>
            <button onClick={() => setDone(false)} className="btn-line mt-8">Send another message</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div>
              <p className="eyebrow mb-3">Enquiry</p>
              <h2 className="text-3xl md:text-4xl">Tell us a little about you.</h2>
            </div>
            <Field k="name" label="Name"><input id="name" className={cls('name')} value={v.name} onChange={set('name')} placeholder="Your full name" autoComplete="name" /></Field>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field k="email" label="Email"><input id="email" type="email" className={cls('email')} value={v.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" /></Field>
              <Field k="mobile" label="Mobile Number"><input id="mobile" type="tel" className={cls('mobile')} value={v.mobile} onChange={set('mobile')} placeholder="Your mobile number" autoComplete="tel" /></Field>
            </div>
            <div>
              <p className="mb-3 text-[11px] uppercase tracking-[0.25em] text-gold">I am interested in</p>
              <div className="flex flex-wrap gap-3">
                {INTERESTS.map((i) => (
                  <button type="button" key={i} onClick={() => setV({ ...v, interest: v.interest === i ? '' : i })}
                    className={`border px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition ${v.interest === i ? 'border-gold bg-gold text-charcoal' : 'border-charcoal/20 hover:border-gold'}`}>{i}</button>
                ))}
              </div>
            </div>
            <Field k="message" label="Message"><textarea id="message" rows={4} className={cls('message')} value={v.message} onChange={set('message')} placeholder="How can we help you?" /></Field>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-gold"><Send size={16} /> Send Enquiry</button>
              {WHATSAPP_NUMBER && (
                <a className="btn-line" target="_blank" rel="noreferrer" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello DVP Developers, I would like to enquire about the Kirkatwadi project.')}`}><MessageCircle size={16} /> WhatsApp Enquiry</a>
              )}
            </div>
            <p className="flex items-center gap-2 text-xs text-charcoal/60"><ShieldCheck size={15} className="text-gold" /> Your details are used only to respond to your enquiry.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
