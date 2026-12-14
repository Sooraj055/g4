import type { WeddingData } from '../../data/weddingData'
import { longDate } from '../../lib/format'
import { FitText } from '../animations/FitText'
import { Reveal } from '../animations/Reveal'

export function Invitation({ data }: { data: WeddingData }) {
  const { couple, wedding } = data
  const first = couple.order === 'bride-first' ? couple.brideFull : couple.groomFull
  const second = couple.order === 'bride-first' ? couple.groomFull : couple.brideFull
  return (
    <section className="section invite" id="invitation">
      <Reveal>
        <img className="invite-garland" src={data.decorations.inviteGarland} alt="" loading="lazy" />
        <p className="italic">{couple.familyLine}</p>
        <h2 className="display names"><FitText>{first}</FitText></h2>
        <p className="display and">and</p>
        <h2 className="display names"><FitText>{second}</FitText></h2>
        <p className="italic">{couple.inviteLine}</p>
        <p className="date">{longDate(wedding.date, wedding.locale)}</p>
      </Reveal>
    </section>
  )
}
