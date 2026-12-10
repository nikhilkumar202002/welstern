import { images } from '../../data/images'
import Button from '../common/Button'
import Container from '../common/Container'
import ParallaxImage from '../common/ParallaxImage'
import Reveal from '../common/Reveal'

const steps = [
  { k: 'Listen', t: 'We begin with your story, your concerns and how you would like your smile to feel.' },
  { k: 'Plan', t: 'Proportion, shade and balance are considered together with your facial features.' },
  { k: 'Refine', t: 'Your plan is reviewed with you, so every decision is made with clarity.' },
]

export default function SmileDesignSection() {
  return (
    <section aria-labelledby="smile-title" className="relative overflow-hidden bg-forest text-ivory">
      <div aria-hidden className="pointer-events-none absolute -right-[8vw] top-1/2 hidden -translate-y-1/2 select-none font-serif text-[36vw] leading-none text-white/[0.03] lg:block">W</div>
      <Container className="section-y relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="relative order-2 lg:order-1 lg:col-span-5">
          <div aria-hidden className="absolute -left-4 -top-4 h-full w-full border border-gold-light/40 md:-left-6 md:-top-6" />
          <ParallaxImage image={images.ourAttention} sizes="(min-width:1024px) 38vw, 100vw" strength={14} className="relative aspect-square rounded-sm" />
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <Reveal>
            <h2 id="smile-title" className="text-display text-ivory">
              <span className="md:block md:whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">Your Smile. Your Individuality.</span>{' '}
              <em className="text-gold-light md:block md:whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">Our Attention to Detail.</em>
            </h2>
            <p className="mt-8 max-w-xl text-[1.0625rem] leading-relaxed text-ivory/80">
              Personalised smile planning is a collaborative process. Rather than a single standard result, we look at what makes your smile yours, and explore options that respect your natural features and your wishes.
            </p>
          </Reveal>
          <ol className="mt-12 grid gap-8 border-t border-ivory/15 pt-8 sm:grid-cols-3 sm:gap-6">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.k} delay={i * 0.08}>
                <span className="font-serif text-sm text-gold-light">0{i + 1}</span>
                <h3 className="mt-2 font-serif text-2xl text-ivory">{s.k}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ivory/70">{s.t}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-12"><Button variant="light" to="/treatments/cosmetic-dentistry" arrow>Discover Cosmetic Dentistry</Button></Reveal>
        </div>
      </Container>
    </section>
  )
}
