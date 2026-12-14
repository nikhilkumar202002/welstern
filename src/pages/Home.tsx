import { usePageMeta } from '../hooks/usePageMeta'
import HeroSection from '../components/home/HeroSection'
import BrandPromise from '../components/home/BrandPromise'
import AboutSection from '../components/home/AboutSection'
import TreatmentsSection from '../components/home/TreatmentsSection'
import ParallaxBanner from '../components/home/ParallaxBanner'
import SmileDesignSection from '../components/home/SmileDesignSection'
import TreatmentFinder from '../components/home/TreatmentFinder'
import TechnologySection from '../components/home/TechnologySection'
import SpecialistsSection from '../components/home/SpecialistsSection'
import PatientExperience from '../components/home/PatientExperience'
import PatientJourney from '../components/home/PatientJourney'
import SmileGallery from '../components/home/SmileGallery'
import TestimonialsSection from '../components/home/TestimonialsSection'
import GallerySection from '../components/home/GallerySection'
import InternationalPatients from '../components/home/InternationalPatients'
import FAQSection from '../components/home/FAQSection'
import AppointmentSection from '../components/home/AppointmentSection'

export default function Home() {
  usePageMeta('Home', 'Weltstern Dental: a personalised approach to modern dentistry, where thoughtful care and attention to detail create confident, healthy smiles.')
  return (
    <>
      <HeroSection />
      <BrandPromise />
      <AboutSection />
      <TreatmentsSection />
      <SmileDesignSection />
      <ParallaxBanner />
      <TreatmentFinder />
      <TechnologySection />
      <SpecialistsSection />
      <PatientExperience />
      <PatientJourney />
      <SmileGallery />
      <TestimonialsSection />
      <GallerySection />
      <InternationalPatients />
      <FAQSection />
      <AppointmentSection />
    </>
  )
}
