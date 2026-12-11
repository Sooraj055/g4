import { useEffect, useState } from 'react'
import type { WeddingData } from '../../data/weddingData'
import { countdownParts, zonedTimestamp } from '../../lib/format'
import { Reveal } from '../animations/Reveal'
import { Medallion, PearlBand } from '../decorations/Ornaments'

export function Countdown({ data }: { data: WeddingData }) {
  const { countdown, wedding } = data
  const target = zonedTimestamp(countdown.date, countdown.time, wedding.timeZone)
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 15_000)
    return () => window.clearInterval(t)
  }, [])
  const { days, hours, minutes } = countdownParts(target, now)
  const items = [
    [days, countdown.labels.days],
    [hours, countdown.labels.hours],
    [minutes, countdown.labels.minutes],
  ] as const

  return (
    <section className="section countdown" id="countdown">
      <img className="garland" src={data.decorations.garland} alt="" />
      <Reveal>
        <h2 className="display h2" style={{ marginTop: '1.2rem' }}>{countdown.title}</h2>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="medallions" role="timer" aria-label={`${days} days ${hours} hours ${minutes} minutes`}>
          {items.map(([v, label]) => (
            <div className="medal" key={label}>
              <Medallion value={v} />
              <span className="label">{label}</span>
            </div>
          ))}
        </div>
      </Reveal>
      <PearlBand />
    </section>
  )
}
