import type { WeddingData } from '../../data/weddingData'
import { ImageReveal, Reveal } from '../animations/Reveal'

export function Welcome({ data }: { data: WeddingData }) {
  const { welcome, couple, decorations } = data
  return (
    <section className="section welcome" id="welcome">
      <ImageReveal>
        <img src={decorations.welcomePanel} alt="" />
      </ImageReveal>
      <Reveal className="welcome-copy">
        <h2 className="display h2 prewrap">{welcome.title}</h2>
        <p className="italic">{welcome.text || couple.personalMessage}</p>
      </Reveal>
    </section>
  )
}
