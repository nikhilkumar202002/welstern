import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import GallerySection from '../components/home/GallerySection'
import AppointmentSection from '../components/home/AppointmentSection'

export default function Gallery() {
  usePageMeta('Gallery', 'A glimpse of the calm setting and careful, personal treatment at Weltstern Dental.')
  return (
    <>
      <PageHero crumbs={[{ label: 'Gallery' }]} title={<>Inside <em className="text-gold-deep">Weltstern Dental.</em></>} intro="A glimpse of the calm setting and careful, personal treatment we aim to offer every patient." />
      <GallerySection page />
      <AppointmentSection />
    </>
  )
}
