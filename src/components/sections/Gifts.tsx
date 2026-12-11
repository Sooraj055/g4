import type { WeddingData } from '../../data/weddingData'
import { ImageReveal, Reveal } from '../animations/Reveal'
import { GiftFrame } from '../decorations/Illustrations'

export function Gifts({ data }: { data: WeddingData }) {
  const { gifts } = data
  return (
    <section className="section gifts" id="gifts">
      <div className="gift-frame">
        <ImageReveal>
          <GiftFrame />
        </ImageReveal>
        <Reveal className="gift-copy">
          <h2 className="display h2">{gifts.title}</h2>
          <p className="italic">{gifts.text}</p>
        </Reveal>
      </div>
    </section>
  )
}
