import type { WeddingData } from '../../data/weddingData'
import { Reveal } from '../animations/Reveal'

export function Timeline({ data }: { data: WeddingData }) {
  const { timeline, decorations } = data
  return (
    <section className="section timeline" id="timeline">
      <Reveal>
        <h2 className="display h2">{timeline.title}</h2>
      </Reveal>
      <ol className="tl" style={{ listStyle: 'none', padding: 0 }}>
        {timeline.items.map((it, i) => (
          <li key={`${it.time}-${i}`}>
            <Reveal className="tl-item" y={14} delay={0.04}>
              <div className="tl-ico">
                <img src={decorations.timelineIcons[it.icon]} alt="" loading="lazy" />
              </div>
              <div className="tl-dot"><i /></div>
              <div>
                <div className="tl-time">{it.time}</div>
                <div className="tl-label">{it.label}</div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal>
        <p className="italic tl-note">{timeline.note}</p>
      </Reveal>
    </section>
  )
}
