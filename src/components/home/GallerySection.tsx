import Container from '../common/Container'
import ImageReveal from '../common/ImageReveal'
import Reveal from '../common/Reveal'
import { images } from '../../data/images'

const gallery = [
  images.aboutHome,
  images.ourAttention,
  images.sCosmetic,
  images.sGeneral,
  images.sPediatric,
  images.sRestorative,
  images.experienceMirror,
  images.sOrtho,
]

export default function GallerySection() {
  return (
    <section aria-labelledby="gallery-title" className="section-y bg-forest text-ivory">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.24em] text-gold-light">Gallery</p>
          <h2 id="gallery-title" className="mt-4 text-display text-ivory">
            Inside <span className="text-gold-light">Weltstern Dental.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[1.0625rem] leading-normal text-ivory/80">
            A glimpse of our calm, modern clinic and the careful, personal treatment our patients receive every day.
          </p>
        </Reveal>

        {/* 2 rows × 4 cards on desktop, 2 columns on smaller screens */}
        <ul className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:mt-16 lg:grid-cols-4">
          {gallery.map((image, i) => (
            <Reveal as="li" key={image.src} delay={(i % 4) * 0.06} className="group">
              <ImageReveal
                image={image}
                sizes="(min-width:1024px) 25vw, 50vw"
                zoomOnHover
                className="aspect-[4/5] rounded-lg"
              />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
