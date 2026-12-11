import type { WeddingData } from '../../data/weddingData'
import { FitText } from '../animations/FitText'
import { coupleNames, monthDayYear } from '../../lib/format'

export function Hero({ data }: { data: WeddingData }) {
  const [a, b] = coupleNames(data)
  return (
    <section className="hero" id="hero" aria-label="Welcome">
      <div className="hero-art">
        <img src={data.images.hero} alt="" />
      </div>
      <div className="hero-names">
        <h1 className="display">
          <FitText>{a}</FitText>
          <span className="amp">&amp;</span>
          <FitText>{b}</FitText>
        </h1>
        <p className="hero-date oldnum">{monthDayYear(data.wedding.date)}</p>
      </div>
    </section>
  )
}
