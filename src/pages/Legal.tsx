import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import Container from '../components/common/Container'
import { privacyPolicy, termsAndConditions, type LegalBlock } from '../data/legal'
import { getLenis } from '../lib/smoothScroll'

/** In-page jump that works with HashRouter (no #anchor URLs) and Lenis smooth scroll. */
function jumpTo(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(el, { offset: -120 })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' })
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') return <p className="mt-4 text-[1.0625rem] leading-normal text-ink/80">{block}</p>
  return (
    <ul className="mt-4 space-y-2.5">
      {block.list.map((item) => (
        <li key={item} className="flex gap-3 text-[1.0625rem] leading-normal text-ink/80">
          <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const doc = kind === 'privacy' ? privacyPolicy : termsAndConditions
  const other = kind === 'privacy' ? { label: 'Terms & Conditions', to: '/terms' } : { label: 'Privacy Policy', to: '/privacy' }
  usePageMeta(doc.title)

  return (
    <>
      <PageHero crumbs={[{ label: doc.title }]} title={doc.title} intro={doc.intro} />

      <section className="section-y bg-white">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Contents (sticky on desktop) */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-32">
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.22em] text-gold-deep">Last updated</p>
              <p className="mt-2 font-serif text-[1.125rem] text-forest">{doc.updated}</p>

              <nav aria-label="On this page" className="mt-8 hidden border-t border-line pt-6 lg:block">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.22em] text-muted">On this page</p>
                <ol className="mt-4 space-y-1">
                  {doc.sections.map((s, i) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => jumpTo(s.id)}
                        className="flex w-full gap-3 py-1.5 text-left text-[0.875rem] leading-snug text-muted transition-colors hover:text-forest"
                      >
                        <span className="w-6 shrink-0 text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                        <span>{s.heading}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>

              <Link to={other.to} className="mt-8 inline-flex text-[0.78rem] font-medium uppercase tracking-[0.16em] text-forest hover:text-gold-deep">
                Read our {other.label} →
              </Link>
            </div>
          </aside>

          {/* Document */}
          <article className="lg:col-span-8 xl:col-span-8 xl:col-start-5">
            {doc.sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className={`scroll-mt-32 ${i > 0 ? 'mt-12 border-t border-line pt-12' : ''}`}>
                <div className="flex items-baseline gap-4">
                  <span aria-hidden className="text-[0.75rem] font-medium tracking-[0.18em] text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                  <h2 id={`${s.id}-h`} className="font-serif text-[1.5rem] leading-tight text-forest">{s.heading}</h2>
                </div>
                {s.body.map((b, j) => <Block key={j} block={b} />)}
              </section>
            ))}

            <div className="mt-14 rounded-md bg-ivory p-8 md:p-10">
              <p className="font-serif text-[1.25rem] leading-tight text-forest">Questions about this page?</p>
              <p className="mt-2 text-[1.0625rem] leading-normal text-muted">Our team is happy to help. Get in touch and we will respond as promptly as we can.</p>
              <Link to="/contact" className="mt-5 inline-flex min-h-[48px] items-center rounded-full bg-forest px-7 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-forest-deep">
                Contact us
              </Link>
            </div>
          </article>
        </Container>
      </section>
    </>
  )
}
