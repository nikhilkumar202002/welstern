import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import PatientExperienceSection from '../components/home/PatientExperience'
import PatientJourney from '../components/home/PatientJourney'
import SmileGallery from '../components/home/SmileGallery'
import TestimonialsSection from '../components/home/TestimonialsSection'
import FAQSection from '../components/home/FAQSection'
import AppointmentSection from '../components/home/AppointmentSection'

export default function PatientExperience() {
  usePageMeta('Patient Experience', 'A calm, welcoming and patient-focused dental experience at Weltstern Dental.')
  return (
    <>
      <PageHero crumbs={[{ label: 'Patient Experience' }]} title={<>A different kind <em className="text-gold-deep">of dental experience.</em></>} intro="Personal attention, comfortable consultations, clear communication and thoughtful follow-up, at every visit." />
      <PatientExperienceSection />
      <PatientJourney />
      <SmileGallery />
      <TestimonialsSection />
      <FAQSection />
      <AppointmentSection />
    </>
  )
}
