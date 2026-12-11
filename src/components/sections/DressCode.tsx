import type { WeddingData } from '../../data/weddingData'
import { Reveal } from '../animations/Reveal'
import { Guests } from '../decorations/Illustrations'
import { HangingStrands } from '../decorations/Ornaments'

export function DressCode({ data }: { data: WeddingData }) {
  const { dressCode } = data
  return (
    <section className="section dress" id="dress-code">
      <HangingStrands />
      <div className="inner">
        <Reveal>
          <h2 className="display h2">{dressCode.title}</h2>
          <hr className="rule" />
          <p className="display code">{dressCode.code}</p>
          <p className="italic" style={{ marginTop: '1.2rem' }}>{dressCode.note}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <Guests />
        </Reveal>
      </div>
    </section>
  )
}
