import { useCallback, useEffect, useRef, useState } from 'react'
import { X, ZoomIn, ZoomOut, Maximize, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react'

// items: [{src,title}], index: current index or null, onChange(newIndex|null)
export default function ImageLightbox({ items, index, onChange }) {
  const [scale, setScale] = useState(1)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const drag = useRef(null)
  const box = useRef(null)
  const open = index !== null && index !== undefined
  const item = open ? items[index] : null

  const reset = useCallback(() => { setScale(1); setPos({ x: 0, y: 0 }) }, [])
  useEffect(reset, [index, reset])

  const zoom = useCallback((d) => setScale((s) => Math.min(6, Math.max(1, +(s + d).toFixed(2)))), [])
  const go = useCallback((d) => onChange((index + d + items.length) % items.length), [index, items.length, onChange])
  const close = useCallback(() => { if (document.fullscreenElement) document.exitFullscreen?.(); onChange(null) }, [onChange])

  useEffect(() => {
    if (!open) return
    const key = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === '+' || e.key === '=') zoom(0.5)
      if (e.key === '-') zoom(-0.5)
    }
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [open, close, go, zoom])

  if (!open) return null
  const down = (e) => { drag.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => { if (drag.current && scale > 1) setPos({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y }) }
  const up = () => { drag.current = null }
  const fs = () => (document.fullscreenElement ? document.exitFullscreen() : box.current?.requestFullscreen?.())
  const Btn = ({ onClick, label, children }) => (
    <button onClick={onClick} aria-label={label} title={label} className="grid h-11 w-11 place-items-center border border-gold/60 text-white transition hover:bg-gold hover:text-charcoal">{children}</button>
  )

  return (
    <div ref={box} className="fixed inset-0 z-[100] flex flex-col bg-charcoal/95" role="dialog" aria-modal="true">
      <div className="flex items-center justify-between gap-4 px-5 py-4 text-white">
        <p className="min-w-0 flex-1 truncate font-serif text-lg md:text-xl">{item.title}</p>
        <div className="flex shrink-0 gap-1.5">
          <Btn onClick={() => zoom(0.5)} label="Zoom in"><ZoomIn size={18} /></Btn>
          <Btn onClick={() => zoom(-0.5)} label="Zoom out"><ZoomOut size={18} /></Btn>
          <Btn onClick={reset} label="Reset"><RotateCcw size={18} /></Btn>
          <Btn onClick={fs} label="Fullscreen"><Maximize size={18} /></Btn>
          <Btn onClick={close} label="Close"><X size={20} /></Btn>
        </div>
      </div>
      <div className="relative flex-1 overflow-hidden select-none" onWheel={(e) => zoom(e.deltaY < 0 ? 0.3 : -0.3)}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onDoubleClick={() => (scale > 1 ? reset() : setScale(2.5))} style={{ cursor: scale > 1 ? 'grab' : 'zoom-in', touchAction: 'none' }}>
        <img src={item.src} alt={item.title} draggable={false} className="absolute inset-0 m-auto max-h-full max-w-full object-contain"
          style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`, transition: drag.current ? 'none' : 'transform .2s ease' }} />
        {items.length > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous" className="absolute left-3 top-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center bg-charcoal/60 text-white hover:bg-gold hover:text-charcoal"><ChevronLeft /></button>
            <button onClick={() => go(1)} aria-label="Next" className="absolute right-3 top-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center bg-charcoal/60 text-white hover:bg-gold hover:text-charcoal"><ChevronRight /></button>
          </>
        )}
      </div>
      <p className="py-3 text-center text-[11px] uppercase tracking-[0.25em] text-white/60">Scroll or use + / − to zoom · Drag to pan · Double-click to toggle zoom</p>
    </div>
  )
}
