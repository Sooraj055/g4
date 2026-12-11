import type { WeddingData } from '../../data/weddingData'
import { downloadIcs } from '../../lib/calendar'
import { formatTime, longDate, shortLongDate } from '../../lib/format'
import { FitText } from '../animations/FitText'
import { Reveal } from '../animations/Reveal'
import { CalendarIcon, PinIcon } from '../decorations/Illustrations'

export function Ceremony({ data }: { data: WeddingData }) {
  const { wedding, ceremony, events, decorations } = data
  const first = events[0]
  return (
    <section className="panel" id="ceremony" aria-labelledby="ceremony-title">
      <img src={decorations.ceremonyPanel} alt="" />
      <Reveal className="panel-copy">
        <h2 className="display h2 prewrap" id="ceremony-title">{ceremony.title}</h2>
        <p className="label" style={{ marginTop: '1.3rem' }}>{ceremony.eyebrow}</p>
        <p className="display venue"><FitText>{wedding.venueName}</FitText></p>
        <p className="sub">
          {wedding.venueRegion}
          <br />
          {wedding.venueCity}
        </p>
        <p className="when">{longDate(wedding.date, wedding.locale)}</p>
        <div style={{ marginTop: '.6rem' }}>
          {events.map((e) => (
            <p className="ev" key={e.id}>
              {e.name} · {e.venue} · {formatTime(e.time)}
            </p>
          ))}
        </div>
        <div className="stack">
          <a className="link-btn" href={wedding.googleMapsUrl} target="_blank" rel="noreferrer">
            <PinIcon /> {ceremony.mapsLabel}
          </a>
          <button
            type="button"
            className="link-btn"
            onClick={() =>
              downloadIcs({
                title: `${data.couple.bride} & ${data.couple.groom} — Wedding`,
                date: first?.date ?? wedding.date,
                time: first?.time ?? wedding.time,
                timeZone: wedding.timeZone,
                location: wedding.venueAddress,
                description: `${wedding.description} ${shortLongDate(wedding.date, wedding.locale)}`,
              })
            }
          >
            <CalendarIcon /> {ceremony.calendarLabel}
          </button>
        </div>
      </Reveal>
    </section>
  )
}
