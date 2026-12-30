/**
 * The clinic's six services, one page each. Descriptions stay general
 * and make no outcome promises.
 */
import { images, type SiteImage } from './images'

export type TreatmentCategory =
  | 'General Dentistry'
  | 'Cosmetic Dentistry'
  | 'Restorative Dentistry'
  | 'Orthodontics'
  | 'Paediatric Dentistry'
  | 'Emergency Dental Care'

export type Treatment = {
  slug: string
  name: string
  category: TreatmentCategory
  short: string
  /** Optional banner heading on the treatment's own page; falls back to `name`. */
  heading?: string
  intro: string
  considerations: string[]
  /** Optional client photograph; cards fall back to a labelled art-directed frame. */
  image?: SiteImage
  imageNote: string
  featured: boolean
  confirmed: boolean
}

/** The clinic's confirmed treatment areas, in display order. */
export const treatmentCategories: { name: TreatmentCategory; description: string }[] = [
  { name: 'General Dentistry', description: 'Check-ups, cleaning and everyday care for lasting oral health' },
  { name: 'Cosmetic Dentistry', description: 'Refining the appearance of your smile' },
  { name: 'Restorative Dentistry', description: 'Rebuilding comfort, function and form' },
  { name: 'Orthodontics', description: 'Thoughtful alignment at every age' },
  { name: 'Paediatric Dentistry', description: 'Gentle, reassuring care for younger patients' },
  { name: 'Emergency Dental Care', description: 'Prompt help when you are in pain or discomfort' },
]

export const treatments: Treatment[] = [
  {
    slug: 'general-dentistry',
    image: images.sGeneral,
    name: 'General Dentistry',
    category: 'General Dentistry',
    short: 'Preventive check-ups, professional hygiene and everyday care that follows global clinical standards.',
    intro:
      'Regular care is the foundation of a healthy smile. Routine check-ups, professional hygiene and early attention to any concerns keep your teeth and gums healthy in a calm, comfortable setting.',
    considerations: ['Thorough examination of teeth and gums', 'Professional cleaning where appropriate', 'Personalised home-care advice'],
    imageNote: 'Hygiene appointment photography',
    featured: true,
    confirmed: true,
  },
  {
    slug: 'cosmetic-dentistry',
    image: images.sCosmetic,
    name: 'Cosmetic Dentistry',
    category: 'Cosmetic Dentistry',
    short: 'Thoughtful aesthetic care designed around natural harmony.',
    intro:
      'Cosmetic dentistry starts by listening to what bothers you about your smile and what feels natural to you. Whether you are considering whitening, veneers or a broader smile design, we look at your teeth and gums first, map out realistic options with you and keep every step easy to follow.',
    considerations: ['A detailed conversation about your goals', 'Shade, shape and proportion considered together', 'A proposed plan you can review before deciding'],
    imageNote: 'Smile design consultation',
    featured: true,
    confirmed: true,
  },
  {
    slug: 'restorative-dentistry',
    image: images.sRestorative,
    name: 'Restorative Dentistry',
    category: 'Restorative Dentistry',
    short: 'Rebuilding comfort, function and form.',
    heading: 'Precision restorative care designed to last.',
    intro:
      'Restorative dentistry helps repair worn, damaged or missing teeth so your smile feels comfortable and functional again. Whether you need fillings, crowns, root canal treatment or implants, we follow strict international clinical standards, explaining every option clearly and planning care smoothly around your schedule.',
    considerations: ['Clinical assessment and imaging where needed', 'Options and alternatives explained', 'Planned follow-up appointments'],
    imageNote: 'Restorative consultation photography',
    featured: true,
    confirmed: true,
  },
  {
    slug: 'orthodontics',
    image: images.sOrtho,
    name: 'Orthodontics',
    category: 'Orthodontics',
    short: 'Carefully planned alignment for lasting comfort and a confident smile at every age.',
    intro:
      'Orthodontic care gently guides teeth into a healthier, more balanced position. Many patients prefer clear aligners for their comfort, discretion and ease in daily routines. Your dentist will walk you through every suitable option and what it involves day to day.',
    considerations: ['Assessment of your bite and alignment', 'Options explained side by side', 'Regular progress reviews'],
    imageNote: 'Aligner lifestyle portrait',
    featured: true,
    confirmed: true,
  },
  {
    slug: 'pediatric-dentistry',
    image: images.sPediatric,
    name: 'Paediatric Dentistry',
    category: 'Paediatric Dentistry',
    short: 'Gentle, reassuring dental care for babies, children and teens.',
    intro:
      'We know how important it is for parents to trust who is caring for their child. We keep visits calm, gentle and easy to follow at your child\'s pace, with zero pressure, while partnering with you to protect growing teeth and build healthy habits early.',
    considerations: ['A relaxed introduction to the clinic', 'Check-ups and preventive care for growing teeth', 'Practical advice for parents on home care'],
    imageNote: 'Young patient during a gentle check-up',
    featured: true,
    confirmed: true,
  },
  {
    slug: 'emergency-dental-care',
    image: images.sEmergency,
    name: 'Emergency Dental Care',
    category: 'Emergency Dental Care',
    short: 'Timely care for toothache, dental injuries and broken teeth.',
    intro:
      'Dental problems rarely arrive at a convenient time. If you have severe pain, swelling, a broken or knocked-out tooth, or a lost filling or crown, please call the clinic right away and we will do our best to see you as soon as possible.',
    considerations: ['Assessment and relief of pain', 'Stabilising the problem as a first step', 'A clear plan for any further treatment'],
    imageNote: 'Clinician preparing for an urgent appointment',
    featured: true,
    confirmed: true,
  },
]

export const getTreatment = (slug?: string) => treatments.find((t) => t.slug === slug)
