import {
  Crosshair,
  Layers,
  ScanLine,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { images } from "../../data/images";
import Button from "../common/Button";
import Container from "../common/Container";
import ImageReveal from "../common/ImageReveal";
import ParallaxImage from "../common/ParallaxImage";
import Reveal from "../common/Reveal";

const topics: { icon: LucideIcon; t: string; d: string }[] = [
  {
    icon: Layers,
    t: "Digital smile planning",
    d: "Visual planning tools that help you understand proposed changes before you decide.",
  },
  {
    icon: ScanLine,
    t: "Intraoral scanning",
    d: "A comfortable digital alternative to many traditional impressions.",
  },
  {
    icon: Crosshair,
    t: "Precision dentistry",
    d: "Careful, measured techniques with attention to the smallest detail.",
  },
  {
    icon: Sparkles,
    t: "Modern treatment techniques",
    d: "Contemporary approaches chosen for comfort and long-term care.",
  },
];

export default function TechnologySection() {
  return (
    <section
      aria-labelledby="tech-title"
      className="section-y relative overflow-hidden bg-forest-deep text-ivory"
    >
      {/* soft gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-gold/10 blur-[120px]"
      />

      <Container className="relative">
        {/* Heading row */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.24em] text-gold-light">
              Technology &amp; technique
            </p>
            <h2 id="tech-title" className="mt-4 text-display text-ivory">
              Modern Dentistry. <br className="hidden sm:block" />
              <span className="text-gold-light">Thoughtfully Delivered.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[1.0625rem] leading-normal text-ivory/75">
              Technology is only as valuable as the care behind it. We use it to
              plan with greater clarity and to help you understand every step.
            </p>
          </Reveal>
        </div>

        {/* Bento: large image + detail image + CTA tile */}
        <div className="mt-14 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:grid-rows-2">
          <Reveal className="relative min-h-[340px] overflow-hidden rounded-lg md:min-h-[440px] lg:col-span-7 lg:row-span-2 lg:min-h-[560px]">
            <ParallaxImage
              image={images.technology}
              sizes="(min-width:1024px) 56vw, 100vw"
              strength={14}
              className="absolute inset-0 h-full w-full"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <p className="max-w-md font-serif text-[1.5rem] leading-tight text-ivory md:text-[1.75rem]">
                Every instrument in service of a calmer, clearer visit.
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="relative min-h-[260px] overflow-hidden rounded-lg lg:col-span-5"
          >
            <ImageReveal
              image={images.technologyDetail}
              sizes="(min-width:1024px) 40vw, 100vw"
              className="absolute inset-0 h-full w-full"
            />
          </Reveal>

          <Reveal
            delay={0.14}
            className="flex flex-col justify-between gap-8 rounded-lg bg-gold p-8 text-forest-deep md:p-10 lg:col-span-5"
          >
            <div>
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.22em] text-forest-deep/70">
                Our approach
              </p>
              <p className="mt-4 max-w-sm font-serif text-[1.5rem] leading-tight">
                Clearer planning, so you understand every step before it begins.
              </p>
            </div>
            <div>
              <Button variant="primary" to="/technology" arrow>
                Explore Our Approach
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Topic cards */}
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map(({ icon: Icon, t, d }, i) => (
            <Reveal
              as="li"
              key={t}
              delay={i * 0.06}
              className="group rounded-lg border border-ivory/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-gold/40 hover:bg-white/[0.06] md:p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  aria-hidden
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold-light"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.4} />
                </span>
              </div>
              <h3 className="mt-8 font-serif text-[1.125rem] leading-tight text-ivory">
                {t}
              </h3>
              <p className="mt-2 text-[0.875rem] leading-normal text-ivory/65">
                {d}
              </p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
