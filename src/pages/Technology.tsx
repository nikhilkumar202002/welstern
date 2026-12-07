import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import TechnologySection from '../components/home/TechnologySection'
import SmileDesignSection from '../components/home/SmileDesignSection'
import AppointmentSection from '../components/home/AppointmentSection'

export default function Technology() {
  usePageMeta('Technology & Facilities', 'How Weltstern Dental uses modern dentistry to plan with clarity and care.')
  return (
    <>
      <PageHero crumbs={[{ label: 'Technology & Facilities' }]} title={<>Modern dentistry. <em className="text-gold-deep">Thoughtfully delivered.</em></>} intro="Specific equipment and facilities will be listed here once confirmed by the clinic." />
      <TechnologySection />
      <SmileDesignSection />
      <AppointmentSection />
    </>
  )
}
