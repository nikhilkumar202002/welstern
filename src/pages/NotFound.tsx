import { usePageMeta } from '../hooks/usePageMeta'
import Container from '../components/common/Container'
import Button from '../components/common/Button'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <section className="bg-ivory">
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
        <h1 className="text-display">This page could not be found.</h1>
        <Button className="mt-10" to="/" arrow>Return home</Button>
      </Container>
    </section>
  )
}
