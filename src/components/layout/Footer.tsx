import { Link } from "react-router-dom";
import { siteConfig } from "../../data/siteConfig";
import { treatments } from "../../data/treatments";
import Logo from "../common/Logo";

const colTitle =
  "text-[0.7rem] font-medium uppercase text-gold-light";
const linkCls =
  "link-underline text-[0.95rem] text-ivory/75 transition-colors hover:text-ivory";

export default function Footer() {
  const { contact, social, brand, divisions, legal } = siteConfig;
  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="container-site pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-3">
            <Logo dark />
            {siteConfig.logo.isPlaceholder && (
              <p className="mt-3 text-[0.68rem] uppercase text-ivory/40">
                Temporary wordmark · original logo to follow
              </p>
            )}
            <p className="mt-8 max-w-sm text-[1.0625rem] leading-normal text-ivory/80">
              {brand.intro}
            </p>
          </div>

          <nav aria-label="Quick links" className="lg:col-span-2">
            <p className={colTitle}>Explore</p>
            <ul className="mt-6 space-y-3">
              {[...siteConfig.nav.slice(1), ...siteConfig.footerNav, ...siteConfig.secondaryNav].map(
                (n) => (
                  <li key={n.to}>
                    <Link to={n.to} className={linkCls}>
                      {n.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <nav aria-label="Our treatments" className="lg:col-span-2">
            <p className={colTitle}>Our Treatments</p>
            <ul className="mt-6 space-y-3">
              {treatments.map((t) => {
                return (
                  <li key={t.slug}>
                    <Link to={`/treatments/${t.slug}`} className={linkCls}>
                      {t.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="lg:col-span-5">
            <p className={colTitle}>Visit &amp; contact</p>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {contact.locations.map((loc) => (
                <address key={loc.name} className="not-italic">
                  <p className="font-serif text-[1.125rem] text-ivory">
                    {loc.name}
                  </p>
                  <div className="mt-2 space-y-0.5 text-[0.875rem] leading-normal text-ivory/70">
                    {loc.addressLines.map((l) => (
                      <p key={l}>{l}</p>
                    ))}
                  </div>
                  <p className="mt-3">
                    <a
                      href={`tel:${loc.phone.replace(/\s/g, "")}`}
                      className={linkCls}
                    >
                      {loc.phone}
                    </a>
                  </p>
                  {loc.mapUrl && (
                    <p className="mt-2">
                      <a
                        href={loc.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkCls}
                        aria-label={`Get directions to our ${loc.name} clinic on Google Maps (opens in a new tab)`}
                      >
                        Get directions
                      </a>
                    </p>
                  )}
                </address>
              ))}
            </div>
            {contact.email && (
              <div className="mt-8 border-t border-ivory/15 pt-6">
                <p className={colTitle}>Email</p>
                <p className="mt-3">
                  <a href={`mailto:${contact.email}`} className={linkCls}>
                    {contact.email}
                  </a>
                </p>
              </div>
            )}
            {contact.hours && (
              <div className="mt-8 border-t border-ivory/15 pt-6">
                <p className={colTitle}>Working hours</p>
                <div className="mt-3 space-y-1 text-[0.875rem] text-ivory/70">
                  {contact.hours.map((h) => (
                    <p key={h}>{h}</p>
                  ))}
                </div>
              </div>
            )}
            {social.length > 0 && (
              <ul className="mt-8 flex gap-5">
                {social.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      className={linkCls}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-ivory/15 pt-8 md:flex-row md:items-center">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.72rem] uppercase">
            <span className="text-ivory/50">A Weltstern company ·</span>
            {divisions.map((d, i) => (
              <span key={d.label} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="text-ivory/25">
                    |
                  </span>
                )}
                <span
                  className={d.current ? "text-gold-light" : "text-ivory/50"}
                  aria-current={d.current ? "true" : undefined}
                >
                  {d.label}
                </span>
              </span>
            ))}
          </p>
          <div className="flex flex-wrap items-center gap-6 text-[0.8rem] text-ivory/55">
            <span>
              © {new Date().getFullYear()} {brand.name}
            </span>
            {legal.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="link-underline hover:text-ivory"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
