import { zonedTimestamp } from './format'

const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export interface IcsEvent {
  title: string
  date: string
  time: string
  timeZone: string
  location: string
  description?: string
  durationHours?: number
}

/** Build and download a .ics file – no backend needed. */
export function downloadIcs(ev: IcsEvent) {
  const start = zonedTimestamp(ev.date, ev.time, ev.timeZone)
  const end = start + (ev.durationHours ?? 6) * 3600_000
  const esc = (s: string) => s.replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n')
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Swara//Embroidered Garden//EN',
    'BEGIN:VEVENT',
    `UID:${start}@swara`,
    `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(ev.title)}`,
    `LOCATION:${esc(ev.location)}`,
    `DESCRIPTION:${esc(ev.description ?? '')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `${ev.title.replace(/\W+/g, '-').toLowerCase()}.ics`
  a.click()
  URL.revokeObjectURL(url)
}
