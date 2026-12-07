import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import PageHero from '../components/common/PageHero'
import Container from '../components/common/Container'
import AppointmentForm from '../components/common/AppointmentForm'
import PlaceholderTag from '../components/common/PlaceholderTag'
import Reveal from '../components/common/Reveal'
import { siteConfig } from '../data/siteConfig'

export default function Contact() {
  usePageMeta('Contact Us', 'Contact Weltstern Dental or request a consultation.')
  const c = siteConfig.contact
  const rows = [
    { icon: MapPin, label: 'Address', value: c.addressLines?.join(', ') },
    { icon: Phone, label: 'Phone', value: c.phone, href: c.phone ? `tel:${c.phone}` : undefined },
    { icon: Mail, label: 'Email', value: c.email, href: c.email ? `mailto:${c.email}` : undefined },
    { icon: Clock, label: 'Opening hours', value: c.hours?.join(' · ') },
  ]
  return (
    <>
      <PageHero crumbs={[{ label: 'Contact' }]} title={<>We would be <em className="text-gold-deep">glad to hear from you.</em></>} intro="Send us a consultation request and our team will be in touch." />
      <section className="section-y bg-white">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            {!c.confirmed && <PlaceholderTag>Contact details awaiting confirmation</PlaceholderTag>}
            <dl className="mt-8 border-t border-line">
              {rows.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-5 border-b border-line py-6">
                  <Icon aria-hidden className="mt-1 h-5 w-5 text-gold" strokeWidth={1.2} />
                  <div>
                    <dt className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted">{label}</dt>
                    <dd className="mt-1.5 font-serif text-xl text-forest">{value ? (href ? <a href={href} className="link-underline">{value}</a> : value) : <span className="text-forest/45">To be confirmed</span>}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.08} className="rounded-sm bg-ivory p-6 sm:p-10 lg:col-span-7 lg:col-start-6 lg:p-12">
            <h2 className="mb-8 font-serif text-4xl text-forest">Request a consultation</h2>
            <AppointmentForm />
          </Reveal>
        </Container>
      </section>
    </>
  )
}
