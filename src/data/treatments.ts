/**
 * PROPOSED treatment list, based on the client's reference sites.
 * Every entry is `confirmed: false` until the clinic signs off its services
 * and copy. Descriptions stay general and make no outcome promises.
 */
import { images, type SiteImage } from './images'

export type TreatmentCategory =
  | 'General Dentistry'
  | 'Cosmetic Dentistry'
  | 'Restorative Dentistry'
  | 'Orthodontics'
  | 'Pediatric Dentistry'
  | 'Emergency Dental Care'

export type Treatment = {
  slug: string
  name: string
  category: TreatmentCategory
  short: string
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
  { name: 'Pediatric Dentistry', description: 'Gentle, reassuring care for younger patients' },
  { name: 'Emergency Dental Care', description: 'Prompt help when you are in pain or discomfort' },
]

export const treatments: Treatment[] = [
  {
    slug: 'digital-smile-design',
    image: images.tSmileDesign,
    name: 'Digital Smile Design',
    category: 'Cosmetic Dentistry',
    short: 'Plan and preview your smile with clarity before treatment begins.',
    intro:
      'Smile design begins with a conversation about how you would like to feel when you smile. Your dentist considers your facial features, the proportion of your teeth and your personal goals to shape a plan that is entirely your own.',
    considerations: ['A detailed conversation about your goals', 'Photographic and clinical assessment', 'A proposed plan you can review before deciding'],
    imageNote: 'Smile design consultation',
    featured: true,
    confirmed: false,
  },
  {
    slug: 'dental-implants',
    image: images.tImplants,
    name: 'Dental Implants',
    category: 'Restorative Dentistry',
    short: 'A considered option for replacing missing teeth.',
    intro:
      'For many patients, implants are one way to replace missing teeth. Whether they are suitable depends on your oral health and individual circumstances, which your dentist will discuss with you in detail.',
    considerations: ['Assessment of suitability', 'A clear explanation of each stage', 'Planned follow-up appointments'],
    imageNote: 'Implant consultation photography',
    featured: true,
    confirmed: false,
  },
  {
    slug: 'veneers-and-crowns',
    image: images.tVeneers,
    name: 'Dental Veneers & Crowns',
    category: 'Cosmetic Dentistry',
    short: 'Restorations crafted to complement your natural smile.',
    intro:
      'Veneers and crowns can help to protect, restore or refine teeth. Shade, shape and proportion are discussed carefully so that any restoration sits naturally within your smile.',
    considerations: ['Shade and shape selection together', 'Discussion of alternatives', 'Guidance on long-term care'],
    imageNote: 'Natural smile close-up',
    featured: true,
    confirmed: false,
  },
  {
    slug: 'orthodontics-and-aligners',
    image: images.tOrtho,
    name: 'Orthodontics & Clear Aligners',
    category: 'Orthodontics',
    short: 'Discreet approaches to straighter, well-aligned teeth.',
    intro:
      'Orthodontic care can gently guide teeth into a better position. Your dentist will explain the approaches that may suit you, including clear aligner options, and what each involves day to day.',
    considerations: ['Assessment of your bite and alignment', 'Options explained side by side', 'Regular progress reviews'],
    imageNote: 'Aligner lifestyle portrait',
    featured: true,
    confirmed: false,
  },
  {
    slug: 'teeth-whitening',
    image: images.tWhitening,
    name: 'Teeth Whitening',
    category: 'Cosmetic Dentistry',
    short: 'A gentle, professionally guided brightening of your smile.',
    intro:
      'Professional whitening is planned around the natural shade of your teeth and your sensitivity. We aim for a brighter result that still looks natural and suits you.',
    considerations: ['Shade assessment before treatment', 'Advice on sensitivity', 'Aftercare guidance'],
    imageNote: 'Soft daylight smile portrait',
    featured: true,
    confirmed: false,
  },
  {
    slug: 'root-canal-treatment',
    image: images.tRootCanal,
    name: 'Root Canal Treatment',
    category: 'Restorative Dentistry',
    short: 'Careful treatment aimed at preserving your natural tooth.',
    intro:
      'When the inside of a tooth is affected, root canal treatment may help to preserve it. We take time to explain each step and keep your comfort at the centre of the appointment.',
    considerations: ['Clinical examination and imaging where needed', 'Each step explained beforehand', 'Follow-up to review healing'],
    imageNote: 'Calm treatment room photography',
    featured: true,
    confirmed: false,
  },
  {
    slug: 'preventive-check-ups',
    image: images.tPreventive,
    name: 'Preventive Check-ups',
    category: 'General Dentistry',
    short: 'Routine examinations and hygiene care for lasting oral health.',
    intro:
      'Regular check-ups help to keep your teeth and gums healthy and allow any concerns to be discussed early, in an unhurried setting.',
    considerations: ['Thorough examination', 'Professional cleaning where appropriate', 'Personalised home-care advice'],
    imageNote: 'Hygiene appointment photography',
    featured: false,
    confirmed: false,
  },
  {
    slug: 'pediatric-dentistry',
    image: images.tOrtho,
    name: "Children's Dentistry",
    category: 'Pediatric Dentistry',
    short: 'Gentle, reassuring dental care for babies, children and teens.',
    intro:
      'A positive first experience shapes how children feel about the dentist for years to come. We take time to explain each step in a calm, friendly way, and work with parents to build healthy habits early.',
    considerations: ['A relaxed introduction to the clinic', 'Check-ups and preventive care for growing teeth', 'Practical advice for parents on home care'],
    imageNote: 'Young patient during a gentle check-up',
    featured: false,
    confirmed: true,
  },
  {
    slug: 'emergency-dental-care',
    image: images.experienceCare,
    name: 'Emergency Dental Care',
    category: 'Emergency Dental Care',
    short: 'Prompt attention for toothache, injuries and broken teeth.',
    intro:
      'Dental problems rarely arrive at a convenient time. If you have severe pain, swelling, a broken or knocked-out tooth, or a lost filling or crown, please call the clinic and we will do our best to see you as soon as possible.',
    considerations: ['Assessment and relief of pain', 'Stabilising the problem as a first step', 'A clear plan for any further treatment'],
    imageNote: 'Clinician preparing for an urgent appointment',
    featured: false,
    confirmed: true,
  },
]

export const getTreatment = (slug?: string) => treatments.find((t) => t.slug === slug)
