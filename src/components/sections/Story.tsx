import type { WeddingData } from '../../data/weddingData'
import { ImageReveal, Reveal } from '../animations/Reveal'

export function Story({ data }: { data: WeddingData }) {
  const { story, decorations } = data
  return (
    <section className="section story" id="story">
      <div className="story-wrap">
        <ImageReveal>
          <img src={decorations.storyArch} alt="" />
        </ImageReveal>
        <div className="story-copy">
          <Reveal>
            <h2 className="display h2">{story.title}</h2>
            <hr className="rule" />
            <p className="italic">{story.text}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
