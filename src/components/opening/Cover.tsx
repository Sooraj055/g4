import { useEffect, useState } from 'react'
import type { WeddingData } from '../../data/weddingData'
import { coupleDisplay, initials, longDate } from '../../lib/format'
import { Plaque } from '../decorations/Illustrations'

/** Linen double-door cover. Tap → the doors part and reveal the invitation. */
export function Cover({ data, onOpen }: { data: WeddingData; onOpen: () => void }) {
  const [open, setOpen] = useState(false)
  const [gone, setGone] = useState(false)
  const { first, second } = initials(data)
  const bg = data.images.coverBackground

  useEffect(() => {
    document.body.classList.toggle('locked', !gone)
    return () => document.body.classList.remove('locked')
  }, [gone])

  const handleOpen = () => {
    if (open) return
    setOpen(true)
    onOpen()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => setGone(true), reduce ? 50 : 1700)
  }

  return (
    <div
      className={`cover${open ? ' open' : ''}${gone ? ' is-gone' : ''}`}
      style={bg ? { backgroundImage: `url(${bg})`, backgroundSize: 'cover' } : undefined}
    >
      <div className="door left" />
      <div className="door right" />
      <button
        type="button"
        className="cover-btn"
        onClick={handleOpen}
        aria-label={`Tap to open the invitation for ${coupleDisplay(data)}, ${longDate(data.wedding.date, data.wedding.locale)}`}
      >
        <Plaque first={first} second={second} />
        <span className="tap">Tap to open</span>
      </button>
    </div>
  )
}
