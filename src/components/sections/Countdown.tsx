import { useEffect, useState } from 'react'
import type { WeddingData } from '../../data/weddingData'
import { countdownParts, coupleDisplay, longDate, zonedTimestamp } from '../../lib/format'
import { FitText } from '../animations/FitText'
import { Reveal } from '../animations/Reveal'
import { Medallion } from '../decorations/Ornaments'

/** The closing screen of the invitation. */
export function Countdown({ data }: { data: WeddingData }) {
  const { countdown, wedding, decorations, extras } = data
  const target = zonedTimestamp(wedding.date, wedding.time, wedding.timeZone)
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const tick = () => setNow(Date.now())
    const t = window.setInterval(tick, 1000)
    return () => window.clearInterval(t)
  }, [])
  const { days, hours, minutes } = countdownParts(target, now)
  const arrived = now >= target
  const items = [
    [days, countdown.labels.days],
    [hours, countdown.labels.hours],
    [minutes, countdown.labels.minutes],
  ] as const

  return (
    <section className="closing" id="countdown">
      <div className="closing-art">
        <img src={decorations.closingArt} alt="" loading="lazy" />
        <Reveal className="closing-copy">
          <h2 className="display h2">{countdown.title}</h2>
          {arrived ? (
            <p className="italic closing-arrived">{countdown.arrived}</p>
          ) : (
            <>
              <p className="italic closing-sub">{countdown.subtitle}</p>
              <div
                className="medallions"
                role="timer"
                aria-label={items.map(([v, label]) => `${v} ${label}`).join(' ')}
              >
                {items.map(([v, label]) => (
                  <div className="medal" key={label}>
                    <Medallion value={v} />
                    <span className="label">{label}</span>
                  </div>
                ))}
              </div>
            </>
          )}
          <hr className="rule" />
          <p className="display closing-names">
            <FitText>{coupleDisplay(data)}</FitText>
          </p>
          <p className="italic closing-date">{longDate(wedding.date, wedding.locale)}</p>
        </Reveal>
      </div>
      <p className="closing-foot">
        {extras.footerText && <span>{extras.footerText}</span>}
        <span>{extras.madeBy}</span>
      </p>
    </section>
  )
}
