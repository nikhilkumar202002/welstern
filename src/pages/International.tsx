import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import InternationalPatients from '../components/home/InternationalPatients'
import PatientJourney from '../components/home/PatientJourney'
import AppointmentSection from '../components/home/AppointmentSection'

export default function International() {
  usePageMeta('International Patients', 'Planning dental care with Weltstern Dental from abroad.')
  return (
    <>
      <PageHero crumbs={[{ label: 'International Patients' }]} title={<>Exceptional care, <em className="text-gold-deep">wherever you call home.</em></>} intro="This service is proposed and awaiting confirmation by the clinic. Travel, accommodation or transfer arrangements are not offered unless confirmed." />
      <InternationalPatients />
      <PatientJourney />
      <AppointmentSection />
    </>
  )
}
