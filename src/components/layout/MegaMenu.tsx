import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { treatmentCategories, treatments } from '../../data/treatments'
import { images } from '../../data/images'
import Container from '../common/Container'

type Props = { id: string; onNavigate: () => void }

export default function MegaMenu({ id, onNavigate }: Props) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-full border-b border-line border-t-2 border-t-gold bg-white shadow-[0_30px_60px_-40px_rgba(9,44,37,0.35)]"
    >
      <Container className="grid grid-cols-12 gap-10 py-12">
        <div className="col-span-3 border-r border-line pr-10">
          <p className="font-serif text-[2rem] leading-tight text-forest">Care shaped around <em className="text-gold-deep">your</em> smile.</p>
          <Link to="/treatments" onClick={onNavigate} className="mt-8 inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-forest hover:text-gold-deep">
            <span className="link-underline pb-0.5">View all treatments</span>
            <ArrowRight aria-hidden className="h-3.5 w-3.5" strokeWidth={1.4} />
          </Link>
        </div>
        <div className="col-span-6 grid grid-cols-2 gap-x-10 gap-y-9">
          {treatmentCategories.map((cat) => (
            <div key={cat.name}>
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-gold-deep">{cat.name}</p>
              <p className="mt-1 text-[0.85rem] text-muted">{cat.description}</p>
              <ul className="mt-4 space-y-2.5">
                {treatments.filter((t) => t.category === cat.name).map((t) => (
                  <li key={t.slug}>
                    <Link to={`/treatments/${t.slug}`} onClick={onNavigate} className="font-serif text-[1.3rem] leading-tight text-forest transition-colors hover:text-gold-deep">
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link to="/treatments/digital-smile-design" onClick={onNavigate} className="group col-span-3 block">
          <div className="aspect-[4/5] overflow-hidden rounded-sm">
            <img src={images.tVeneers.src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-lux group-hover:scale-[1.04]" />
          </div>
          <p className="mt-4 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-muted">Featured</p>
          <p className="mt-1 font-serif text-xl text-forest">Digital Smile Design</p>
        </Link>
      </Container>
    </motion.div>
  )
}
