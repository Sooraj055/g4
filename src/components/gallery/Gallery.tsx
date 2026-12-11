import type { WeddingData } from '../../data/weddingData'
import { Reveal } from '../animations/Reveal'

/** Optional – renders only when images.gallery has entries. */
export function Gallery({ data }: { data: WeddingData }) {
  const photos = data.images.gallery
  if (!photos.length) return null
  return (
    <section className="gallery" id="gallery" aria-label="Photographs">
      {photos.map((src, i) => (
        <Reveal key={src + i} delay={(i % 2) * 0.08}>
          <img src={src} alt="" loading="lazy" />
        </Reveal>
      ))}
    </section>
  )
}
