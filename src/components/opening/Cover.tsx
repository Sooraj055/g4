import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { WeddingData } from '../../data/weddingData'
import { coupleDisplay, initials, longDate } from '../../lib/format'
import { Plaque } from '../decorations/Illustrations'
import { OPENING, PART, SETTLE } from './timeline'

/** Resolve once the hero layers are decoded (or after a short grace period). */
function preload(urls: string[], timeout = 2500) {
  const all = Promise.all(
    urls.filter(Boolean).map((src) => {
      const img = new Image()
      img.src = src
      return img.decode().catch(() => {})
    }),
  )
  return Promise.race([all, new Promise((r) => window.setTimeout(r, timeout))])
}

/** Embroidered double doors. Tap → they part onto the garden assembling behind. */
export function Cover({ data, onOpen }: { data: WeddingData; onOpen: () => void }) {
  const [state, setState] = useState<'closed' | 'loading' | 'opening' | 'gone'>('closed')
  const [artReady, setArtReady] = useState(false)
  const reduce = useReducedMotion()
  const { first, second } = initials(data)
  const { coverBackground, hero, heroCurtains, heroForeground } = data.images
  const opening = state === 'opening'

  useEffect(() => {
    document.body.classList.toggle('locked', state !== 'gone')
    return () => document.body.classList.remove('locked')
  }, [state])

  useEffect(() => {
    preload([hero, heroCurtains, heroForeground])
    preload([coverBackground]).then(() => setArtReady(true))
  }, [coverBackground, hero, heroCurtains, heroForeground])

  if (state === 'gone') return null

  const handleOpen = async () => {
    if (state !== 'closed') return
    setState('loading')
    await preload([hero, heroCurtains, heroForeground])
    window.scrollTo(0, 0)
    setState('opening')
    onOpen()
  }

  const door = (side: 'left' | 'right') => (
    <motion.div
      className={`door ${side}`}
      initial={false}
      animate={opening ? (reduce ? { opacity: 0 } : { x: side === 'left' ? '-101%' : '101%' }) : { x: '0%' }}
      transition={reduce ? { duration: 0.4 } : { ...OPENING.doors, ease: PART }}
      onAnimationComplete={side === 'left' ? () => opening && setState('gone') : undefined}
    >
      {coverBackground && (
        <motion.img
          src={coverBackground}
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: artReady ? 1 : 0 }}
          transition={{ duration: 1.3, ease: SETTLE }}
        />
      )}
    </motion.div>
  )

  return (
    <div className="cover">
      <motion.div
        className="cover-backdrop"
        initial={false}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ ...OPENING.doors, ease: SETTLE }}
      />
      <div className="cover-stage">
        {door('left')}
        {door('right')}
        <motion.button
          type="button"
          className="cover-btn"
          onClick={handleOpen}
          aria-label={`Tap to open the invitation for ${coupleDisplay(data)}, ${longDate(data.wedding.date, data.wedding.locale)}`}
          initial={false}
          animate={{ opacity: opening ? 0 : 1 }}
          transition={{ ...OPENING.plaqueOut, ease: SETTLE }}
        >
          <motion.span
            className="plaque-wrap"
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            animate={artReady ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.5, duration: 1.2, ease: SETTLE }}
          >
            <Plaque first={first} second={second} />
          </motion.span>
          <motion.span
            className="tap"
            initial={{ opacity: 0 }}
            animate={artReady ? { opacity: 1 } : undefined}
            transition={{ delay: 1.2, duration: 1.2 }}
          >
            <span>Tap to open</span>
          </motion.span>
        </motion.button>
      </div>
    </div>
  )
}
