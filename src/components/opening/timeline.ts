/**
 * One shared score for the opening, in seconds after the tap. The cover (doors)
 * and the hero (garden) both read from it, so they move as a single piece.
 */
export const OPENING = {
  plaqueOut: { delay: 0, duration: 0.55 },
  doors: { delay: 0.3, duration: 1.9 },
  garden: { delay: 0.35, duration: 1.5 },
  curtains: { delay: 0.7, duration: 1.6 },
  flowers: { delay: 1.05, duration: 1.6 },
  names: { delay: 1.55, duration: 1.2 },
  date: { delay: 1.95, duration: 1.1 },
} as const

/** Gentle settle used by everything that arrives. */
export const SETTLE = [0.22, 0.61, 0.36, 1] as const
/** Slow start and slow stop for the doors. */
export const PART = [0.65, 0, 0.25, 1] as const
