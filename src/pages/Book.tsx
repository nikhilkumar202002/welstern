import { useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import Container from '../components/common/Container'
import AppointmentForm from '../components/common/AppointmentForm'

export default function Book() {
  usePageMeta('Book a Consultation', 'Request a personalised consultation with Weltstern Dental.')
  const [params] = useSearchParams()
  return (
    <>
      <PageHero crumbs={[{ label: 'Book a Consultation' }]} title={<>Your journey to a <em className="text-gold-deep">confident smile begins here.</em></>} intro="Take the first step towards personalised dental care. We can help you explore the right treatment options for your smile at your own pace." />
      <section className="section-y bg-white">
        <Container className="max-w-4xl">
          <AppointmentForm defaultTreatment={params.get('treatment') ?? ''} />
        </Container>
      </section>
    </>
  )
}
