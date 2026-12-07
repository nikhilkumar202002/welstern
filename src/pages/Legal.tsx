import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import Container from '../components/common/Container'
import PlaceholderTag from '../components/common/PlaceholderTag'

export default function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const title = kind === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'
  usePageMeta(title)
  return (
    <>
      <PageHero crumbs={[{ label: title }]} title={title} />
      <section className="section-y bg-white">
        <Container className="max-w-3xl">
          <PlaceholderTag>Legal copy to be supplied by the client</PlaceholderTag>
          <p className="mt-8 text-muted">The final {title.toLowerCase()} will be provided and approved by Weltstern before launch. During this preview, the consultation form does not transmit or store any personal or medical information.</p>
        </Container>
      </section>
    </>
  )
}
