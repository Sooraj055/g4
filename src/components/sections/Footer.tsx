import type { WeddingData } from '../../data/weddingData'
import { coupleDisplay, monthDayYear } from '../../lib/format'
import { Reveal } from '../animations/Reveal'
import { Villa } from '../decorations/Illustrations'

export function Footer({ data }: { data: WeddingData }) {
  const { extras, wedding } = data
  return (
    <footer className="footer" id="footer">
      <Reveal>
        <Villa className="villa" />
        <p className="display names">{extras.footerText || coupleDisplay(data)}</p>
        <p className="date oldnum">{monthDayYear(wedding.date)}</p>
        <p className="made">{extras.madeBy}</p>
      </Reveal>
    </footer>
  )
}
