import type { WeddingData } from '../../data/weddingData'
import { downloadIcs } from '../../lib/calendar'
import { formatTime, weekdayLongDate } from '../../lib/format'
import { Reveal } from '../animations/Reveal'
import { CalendarIcon, PinIcon, Villa } from '../decorations/Illustrations'
import { VineStrip } from '../decorations/Ornaments'

export function RecoveryDay({ data }: { data: WeddingData }) {
  const r = data.recoveryDay
  const { locale, timeZone } = data.wedding
  return (
    <section className="section recovery" id="recovery-day">
      <VineStrip />
      <Reveal>
        <h2 className="display h2">{r.title}</h2>
        <hr className="rule" />
        <p className="label">{r.eyebrow}</p>
        <Villa className="villa" />
        <p className="display venue">{r.venue}</p>
        <p className="sub">{r.venueSub}</p>
        <p className="when">
          {weekdayLongDate(r.date, locale)} · {r.fromLabel} {formatTime(r.time).replace(':00', '')}
        </p>
        <hr className="rule" />
        <p className="addr">{r.addressLine1}</p>
        <p className="italic" style={{ margin: 0 }}>{r.addressLine2}</p>
        <hr className="rule" />
        <p className="italic text">{r.text}</p>
        <div className="stack">
          <a className="link-btn" href={r.googleMapsUrl} target="_blank" rel="noreferrer">
            <PinIcon /> {data.ceremony.mapsLabel}
          </a>
          <button
            type="button"
            className="link-btn"
            onClick={() =>
              downloadIcs({
                title: `${r.title} — ${r.venue}`,
                date: r.date,
                time: r.time,
                timeZone,
                location: `${r.venue}, ${r.addressLine1}, ${r.addressLine2}`,
                description: r.text,
                durationHours: 4,
              })
            }
          >
            <CalendarIcon /> {data.ceremony.calendarLabel}
          </button>
        </div>
      </Reveal>
    </section>
  )
}
