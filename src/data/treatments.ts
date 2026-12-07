/**
 * PROPOSED treatment list, based on the client's reference sites.
 * Every entry is `confirmed: false` until the clinic signs off its services
 * and copy. Descriptions stay general and make no outcome promises.
 */
import { images, type SiteImage } from './images'

export type TreatmentCategory = 'Cosmetic' | 'Restorative' | 'Orthodontic' | 'Preventive'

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

export const treatmentCategories: { name: TreatmentCategory; description: string }[] = [
  { name: 'Cosmetic', description: 'Refining the appearance of your smile' },
  { name: 'Restorative', description: 'Rebuilding comfort, function and form' },
  { name: 'Orthodontic', description: 'Thoughtful alignment at every age' },
  { name: 'Preventive', description: 'Ongoing care for lasting oral health' },
]

export const treatments: Treatment[] = [
  {
    slug: 'digital-smile-design',
    image: images.tSmileDesign,
    name: 'Digital Smile Design',
    category: 'Cosmetic',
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
    category: 'Restorative',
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
    category: 'Cosmetic',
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
    category: 'Orthodontic',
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
    category: 'Cosmetic',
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
    category: 'Restorative',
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
    category: 'Preventive',
    short: 'Routine examinations and hygiene care for lasting oral health.',
    intro:
      'Regular check-ups help to keep your teeth and gums healthy and allow any concerns to be discussed early, in an unhurried setting.',
    considerations: ['Thorough examination', 'Professional cleaning where appropriate', 'Personalised home-care advice'],
    imageNote: 'Hygiene appointment photography',
    featured: false,
    confirmed: false,
  },
]

export const getTreatment = (slug?: string) => treatments.find((t) => t.slug === slug)
