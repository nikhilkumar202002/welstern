/**
 * WELTSTERN DENTAL: central site configuration.
 *
 * Everything the client still has to confirm is marked `confirmed: false`
 * or left as `null`. Components hide unconfirmed contact data automatically,
 * so nothing invented is ever shown as fact.
 */

import logoGold from '../assets/logos/weltstern-logo.png'

export type NavItem = { label: string; to: string }

export const siteConfig = {
  brand: {
    parent: 'Weltstern',
    division: 'Dental',
    name: 'Weltstern Dental',
    tagline: 'Exceptional Care. Timeless Smiles.',
    intro:
      'A personalised approach to modern dentistry, guided by thoughtful care, clear communication and an unwavering attention to detail.',
  },

  /**
   * LOGO SWAP POINT
   * Original Weltstern gold wordmark supplied by the client (transparent PNG).
   * To replace it (e.g. with an SVG):
   *   1. add it to src/assets/logos/ (SVG preferred, plus a light version for dark backgrounds)
   *   2. import it below and set `src` / `srcOnDark`
   * The <Logo /> component switches automatically; nothing else changes.
   */
  logo: {
    src: logoGold as string | null,
    srcOnDark: logoGold as string | null,
    alt: 'Weltstern Dental',
    isPlaceholder: false,
  },

  /** Parent-brand divisions shown subtly in the top bar and footer. */
  divisions: [
    { label: 'Healthcare', current: false },
    { label: 'Wellness', current: false },
    { label: 'Dental', current: true },
    { label: 'Properties', current: false },
  ],

  /** Contact details confirmed by the client. Kochi is the primary clinic. */
  contact: {
    confirmed: true,
    /** Main calling number: used by the top bar and the mobile sticky bar. */
    phone: '+91 88 784 784 88' as string | null,
    whatsapp: null as string | null,
    email: 'info@weltstern.org' as string | null,
    addressLines: null as string[] | null,
    city: 'Kochi · Bengaluru' as string | null,
    hours: ['Monday – Saturday: 10:00 am – 7:30 pm', 'Sunday: Closed'] as string[] | null,
    mapUrl: null as string | null,
    locations: [
      {
        name: 'Kochi',
        addressLines: ['Second Floor, Keyhole Clinic', 'Metro Pillar No. 448, Edappally P.O.', 'Kochi, Kerala, India – 682024'],
        phone: '+91 8878478488',
        mapUrl: 'https://maps.app.goo.gl/JQ86vtZVzfBj5Xze6',
      },
      {
        name: 'Bengaluru',
        addressLines: ['First Floor, Eden by MH, New Diagonal Road', 'Opp. Traffic Police Station, 4th Block, Jayanagar', 'Bengaluru, Karnataka – 560011'],
        phone: '+91 8008009043',
        mapUrl: 'https://maps.app.goo.gl/SXjutw82mGr4okx9A',
      },
    ] as { name: string; addressLines: string[]; phone: string; mapUrl?: string }[],
  },

  /** Social links: add only verified profile URLs. */
  social: [] as { label: string; href: string }[],

  /** Section toggles for the client preview. */
  features: {
    /** Before/after gallery stays a labelled placeholder until approved assets exist. */
    smileGallery: true,
    /** Show only if the clinic confirms an international patient service. */
    internationalPatients: true,
    /** Sticky consultation CTA on mobile. */
    mobileBookingBar: true,
  },

  nav: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Treatments', to: '/treatments' },
    { label: 'Our Specialists', to: '/specialists' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Contact', to: '/contact' },
  ] as NavItem[],

  /** Footer-only links: not shown in the header or mobile menu. */
  footerNav: [
    { label: 'Patient Experience', to: '/patient-experience' },
  ] as NavItem[],

  secondaryNav: [
    { label: 'Technology & Facilities', to: '/technology' },
    { label: 'International Patients', to: '/international-patients' },
    { label: 'Book a Consultation', to: '/book' },
  ] as NavItem[],

  legal: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms & Conditions', to: '/terms' },
  ] as NavItem[],
}

export type SiteConfig = typeof siteConfig
