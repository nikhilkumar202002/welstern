import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import Container from '../components/common/Container'
import AppointmentForm from '../components/common/AppointmentForm'
import Reveal from '../components/common/Reveal'
import { siteConfig } from '../data/siteConfig'

export default function Contact() {
  usePageMeta('Contact Us', 'Contact Weltstern Dental or request a consultation.')
  const c = siteConfig.contact
  return (
    <>
      <PageHero crumbs={[{ label: 'Contact' }]} title={<>We would be <em className="text-gold-deep">glad to hear from you.</em></>} intro="Send us a consultation request and our team will be in touch." />
      <section className="section-y bg-white">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <p className="text-[0.75rem] font-medium uppercase text-gold-deep">Our clinics</p>
            <div className="mt-6 space-y-4">
              {c.locations.map((loc) => (
                <div key={loc.name} className="rounded-lg border border-line bg-ivory p-6">
                  <p className="font-serif text-[1.375rem] leading-tight text-forest">{loc.name}</p>
                  <div className="mt-4 flex gap-3 text-[0.9375rem] leading-normal text-ink/80">
                    <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.5} />
                    <address className="not-italic">{loc.addressLines.map((l) => <span key={l} className="block">{l}</span>)}</address>
                  </div>
                  <a href={`tel:${loc.phone.replace(/\s/g, '')}`} className="mt-3 flex items-center gap-3 text-[0.9375rem] text-forest hover:text-gold-deep">
                    <Phone aria-hidden className="h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.5} />
                    <span className="link-underline">{loc.phone}</span>
                  </a>
                </div>
              ))}
            </div>
            {c.email && (
              <div className="mt-4 flex gap-3 rounded-lg border border-line p-6">
                <Mail aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.75rem] font-medium uppercase text-muted">Email</p>
                  <a href={`mailto:${c.email}`} className="link-underline mt-2 inline-block text-[0.9375rem] text-forest hover:text-gold-deep">{c.email}</a>
                </div>
              </div>
            )}
            {c.hours && (
              <div className="mt-4 flex gap-3 rounded-lg border border-line p-6">
                <Clock aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.75rem] font-medium uppercase text-muted">Working hours</p>
                  <div className="mt-2 space-y-1 text-[0.9375rem] text-ink/80">{c.hours.map((h) => <p key={h}>{h}</p>)}</div>
                </div>
              </div>
            )}
          </Reveal>
          <Reveal delay={0.08} className="rounded-lg bg-ivory p-6 sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-12">
            <h2 className="mb-8 text-display text-forest">Request a consultation</h2>
            <AppointmentForm />
          </Reveal>
        </Container>
      </section>
    </>
  )
}
