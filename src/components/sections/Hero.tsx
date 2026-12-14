import { motion, useReducedMotion } from 'motion/react'
import type { WeddingData } from '../../data/weddingData'
import { FitText } from '../animations/FitText'
import { OPENING, SETTLE } from '../opening/timeline'
import { coupleNames, initials, monthDayYear } from '../../lib/format'
import { Monogram } from '../decorations/Monogram'

export function Hero({ data, opened = true }: { data: WeddingData; opened?: boolean }) {
  const [a, b] = coupleNames(data)
  const reduce = useReducedMotion()
  const { hero, heroCurtains, heroForeground } = data.images
  const { first, second } = initials(data)

  /** Arrive from `from`, on the shared opening score. */
  const enter = (
    beat: { delay: number; duration: number },
    from: { opacity?: number; y?: number | string } = {},
  ) => {
    const hidden = { opacity: from.opacity ?? 0, y: reduce ? 0 : (from.y ?? 0) }
    return {
      initial: hidden,
      animate: opened ? { opacity: 1, y: 0 } : hidden,
      transition: reduce ? { duration: 0.4 } : { ...beat, ease: SETTLE },
    }
  }

  return (
    <section className="hero" id="hero" aria-label="Welcome">
      <motion.img className="hero-layer" src={hero} alt="" {...enter(OPENING.garden, { opacity: 0.35 })} />
      {heroForeground && (
        <motion.img className="hero-layer" src={heroForeground} alt="" {...enter(OPENING.flowers, { y: 28 })} />
      )}
      {heroCurtains && (
        <motion.img className="hero-curtains" src={heroCurtains} alt="" {...enter(OPENING.curtains, { y: -26 })} />
      )}
      <div className="hero-names">
        <motion.h1 className="display" {...enter(OPENING.names, { y: 12 })}>
          <Monogram first={first} second={second} />
          <FitText>{a}</FitText>
          <span className="amp">&amp;</span>
          <FitText>{b}</FitText>
        </motion.h1>
        <motion.p className="hero-date oldnum" {...enter(OPENING.date, { y: 10 })}>
          {monthDayYear(data.wedding.date)}
          <span className="hero-flourish" aria-hidden="true" />
        </motion.p>
      </div>
    </section>
  )
}
