import type { WeddingData } from '../data/weddingData'

type Parts = { y: number; m: number; d: number }

function parseDate(date: string): Parts {
  const [y, m, d] = date.split('-').map(Number)
  return { y, m, d }
}

/** Format a "YYYY-MM-DD" date without timezone drift. */
export function formatDate(date: string, locale: string, opts: Intl.DateTimeFormatOptions): string {
  const { y, m, d } = parseDate(date)
  return new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...opts }).format(new Date(Date.UTC(y, m - 1, d)))
}

export const longDate = (date: string, locale: string) =>
  formatDate(date, locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export const shortLongDate = (date: string, locale: string) =>
  formatDate(date, locale, { day: 'numeric', month: 'long', year: 'numeric' })

export const monthDayYear = (date: string) =>
  formatDate(date, 'en-US', { month: 'long', day: 'numeric', year: 'numeric' })

export const upperDate = (date: string, locale: string) => shortLongDate(date, locale).toUpperCase()

export const weekdayLongDate = (date: string, locale: string) =>
  formatDate(date, locale, { weekday: 'long' }) + ' | ' + shortLongDate(date, locale)

/** "17:00" → "5:00 PM" */
export function formatTime(time: string): string {
  const [h, m] = time.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${suffix}`
}

export function initials(data: WeddingData): { first: string; second: string } {
  const { bride, groom, order } = data.couple
  const [a, b] = order === 'bride-first' ? [bride, groom] : [groom, bride]
  return { first: a.trim().charAt(0).toUpperCase(), second: b.trim().charAt(0).toUpperCase() }
}

export function coupleNames(data: WeddingData): [string, string] {
  const { bride, groom, order } = data.couple
  return order === 'bride-first' ? [bride, groom] : [groom, bride]
}

export function coupleDisplay(data: WeddingData): string {
  if (data.couple.displayNames) return data.couple.displayNames
  const [a, b] = coupleNames(data)
  return `${a} & ${b}`
}

/** Millisecond timestamp for a venue-local date+time in an IANA zone. */
export function zonedTimestamp(date: string, time: string, timeZone: string): number {
  const { y, m, d } = parseDate(date)
  const [hh, mm] = time.split(':').map(Number)
  const asUtc = Date.UTC(y, m - 1, d, hh, mm)
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  })
  const p = Object.fromEntries(fmt.formatToParts(new Date(asUtc)).map((x) => [x.type, Number(x.value)]))
  const shown = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute)
  return asUtc - (shown - asUtc)
}

export function countdownParts(target: number, now: number) {
  const diff = Math.max(0, target - now)
  const mins = Math.floor(diff / 60000)
  return { days: Math.floor(mins / 1440), hours: Math.floor((mins % 1440) / 60), minutes: mins % 60 }
}
