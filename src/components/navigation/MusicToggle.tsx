import { useEffect, useRef, useState } from 'react'
import { SoundIcon } from '../decorations/Illustrations'

/** Background music. Starts on the opening tap; hidden when no URL is configured. */
export function MusicToggle({ url, started }: { url: string; started: boolean }) {
  const audio = useRef<HTMLAudioElement | null>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    if (!url || !started) return
    const a = (audio.current ??= Object.assign(new Audio(url), { loop: true, volume: 0.5 }))
    a.play().then(() => setOn(true)).catch(() => setOn(false))
    return () => a.pause()
  }, [url, started])

  if (!url || !started) return null
  return (
    <button
      type="button"
      className="music"
      aria-label={on ? 'Mute music' : 'Play music'}
      onClick={() => {
        const a = audio.current
        if (!a) return
        if (a.paused) { a.play(); setOn(true) } else { a.pause(); setOn(false) }
      }}
    >
      <SoundIcon on={on} />
    </button>
  )
}
