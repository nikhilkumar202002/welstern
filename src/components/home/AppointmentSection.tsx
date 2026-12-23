import Container from '../common/Container'
import AppointmentForm from '../common/AppointmentForm'
import Reveal from '../common/Reveal'

export default function AppointmentSection() {
  return (
    <section id="book" aria-labelledby="book-title" className="relative overflow-hidden bg-forest">
      <div aria-hidden className="pointer-events-none absolute -left-[6vw] bottom-[-8vw] select-none font-serif text-[30vw] leading-none text-white/[0.035]">W</div>
      <Container className="section-y relative grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <h2 id="book-title" className="text-display !text-[2rem] md:!text-[2.5rem] lg:!text-[2.875rem] text-ivory">Your Journey to a <br /><em className="text-gold-light">Confident Smile Begins Here.</em></h2>
          <p className="mt-8 max-w-md text-[1.0625rem] leading-relaxed text-ivory/80">Take the first step towards personalised dental care. We can help you explore the right treatment options for your smile at your own pace.</p>
          <ul className="mt-10 space-y-4 border-t border-ivory/15 pt-8 text-[0.95rem] text-ivory/75">
            {['Share a few details in confidence', 'Our team contacts you to arrange a time', 'Meet your dentist for an unhurried consultation'].map((s, i) => (
              <li key={s} className="flex gap-4"><span className="font-serif text-gold-light">0{i + 1}</span>{s}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="rounded-lg bg-ivory p-6 sm:p-10 lg:col-span-7 lg:p-12">
          <AppointmentForm />
        </Reveal>
      </Container>
    </section>
  )
}
