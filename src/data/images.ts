/**
 * Image registry. `source` records where every image comes from so the client
 * can see at a glance which assets are real clinic photography.
 *
 * NOTE: the four photographs below were supplied by the client for the preview.
 * Usage rights for production should be confirmed (they may be licensed stock).
 */
import heroSmile640 from '../assets/images/hero-smile-640.webp'
import heroSmile800 from '../assets/images/hero-smile-800.webp'
import smileDetail550 from '../assets/images/smile-detail-550.webp'
import about700 from '../assets/images/about-consultation-700.webp'
import about1066 from '../assets/images/about-consultation-1066.webp'
import tech900 from '../assets/images/technology-precision-900.webp'
import tech1500 from '../assets/images/technology-precision-1500.webp'
import techDetail600 from '../assets/images/technology-detail-600.webp'
import techDetail800 from '../assets/images/technology-detail-800.webp'
import heroBanner1200 from '../assets/images/hero-banner-1200.webp'
import heroBanner2000 from '../assets/images/hero-banner-2000.webp'
import tSmile from '../assets/images/t-smile-design-600.webp'
import tImplants from '../assets/images/t-implants-800.webp'
import tVeneers from '../assets/images/t-veneers-800.webp'
import tOrtho from '../assets/images/t-ortho-800.webp'
import tWhitening from '../assets/images/t-whitening-800.webp'
import tRootCanal from '../assets/images/t-root-canal-800.webp'
import tPreventive from '../assets/images/t-preventive-800.webp'
import expLarge1000 from '../assets/images/exp-large-1000.webp'
import expLarge1500 from '../assets/images/exp-large-1500.webp'
import expMirror from '../assets/images/exp-mirror-560.webp'
import expCare from '../assets/images/exp-care-440.webp'
import intlPortrait from '../assets/images/intl-portrait-800.webp'
import bannerQuote960 from '../assets/images/banner-quote-960.webp'
import bannerQuote1500 from '../assets/images/banner-quote-1500.webp'
import heroSlide1 from '../assets/home/hero-banner.webp'
import heroSlide2 from '../assets/home/hero-banner-2.webp'
import aboutHome from '../assets/home/about-home-section.webp'
import ourAttention from '../assets/home/our-attention.webp'
import exceptionalCare from '../assets/home/Exceptional-Care.webp'
import sGeneral from '../assets/services/general-denstry.webp'
import sCosmetic from '../assets/services/cosmetic-denstry.webp'
import sRestorative from '../assets/services/Restorative-Dentistry.webp'
import sOrtho from '../assets/services/Orthodontics.webp'
import sPediatric from '../assets/services/Pediatric-Dentistry.webp'
import sEmergency from '../assets/services/Emergency-Dental-Care.webp'
import sCosmetic2 from '../assets/services/cosmetic-dentistry-2-compressed.webp'
import sOrtho2 from '../assets/services/orthodontics-2-compressed.webp'
import sRestorative2 from '../assets/services/restorative-dentistry-2-compressed.webp'
import sCosmetic3 from '../assets/services/cosmetic-denstry-3-compressed.webp'
import sCosmetic4 from '../assets/services/cosmetic-denstry-4-compressed.webp'


export type SiteImage = {
  src: string
  srcSet?: string
  width: number
  height: number
  alt: string
  source: 'client' | 'stock' | 'placeholder'
}

export const images = {
  heroSmile: {
    src: heroSmile800,
    srcSet: `${heroSmile640} 640w, ${heroSmile800} 800w`,
    width: 800, height: 1000,
    alt: 'A smiling patient comparing tooth shades with her dentist during a cosmetic consultation',
    source: 'client',
  },
  smileDetail: {
    src: smileDetail550, width: 550, height: 550,
    alt: 'Close view of a shade guide held beside a natural smile',
    source: 'client',
  },
  aboutConsultation: {
    src: about1066,
    srcSet: `${about700} 700w, ${about1066} 1066w`,
    width: 1066, height: 1333,
    alt: 'A dentist preparing the treatment light while speaking with a seated patient',
    source: 'client',
  },
  technology: {
    src: tech1500,
    srcSet: `${tech900} 900w, ${tech1500} 1500w`,
    width: 1500, height: 1000,
    alt: 'A dentist using a precision curing light during treatment',
    source: 'client',
  },
  technologyDetail: {
    src: techDetail800,
    srcSet: `${techDetail600} 600w, ${techDetail800} 800w`,
    width: 800, height: 800,
    alt: 'A clinician holding a protective shield and a modern curing instrument',
    source: 'client',
  },
  heroBanner: {
    src: heroBanner2000,
    srcSet: `${heroBanner1200} 1200w, ${heroBanner2000} 2000w`,
    width: 2000, height: 1333,
    alt: 'A dentist preparing the treatment light for a seated patient in a calm, modern clinic',
    source: 'client',
  },
  bannerQuote: {
    src: bannerQuote1500,
    srcSet: `${bannerQuote960} 960w, ${bannerQuote1500} 1500w`,
    width: 1500, height: 1000,
    alt: 'A smiling patient comparing tooth shades with her dentist',
    source: 'client',
  },
  experienceLarge: {
    src: expLarge1500,
    srcSet: `${expLarge1000} 1000w, ${expLarge1500} 1500w`,
    width: 1500, height: 938,
    alt: 'A calm treatment room with a dentist and patient in conversation',
    source: 'client',
  },
  experienceMirror: { src: expMirror, width: 560, height: 700, alt: 'A patient viewing her smile in a hand mirror', source: 'client' },
  experienceCare: { src: expCare, width: 440, height: 550, alt: 'A clinician holding a modern dental instrument with care', source: 'client' },
  internationalPortrait: { src: intlPortrait, width: 800, height: 963, alt: 'A patient seated comfortably in a modern treatment chair', source: 'client' },
  tSmileDesign: { src: tSmile, width: 600, height: 450, alt: 'A shade guide held beside a natural smile', source: 'client' },
  tImplants: { src: tImplants, width: 800, height: 600, alt: 'A dentist preparing the treatment light for a patient', source: 'client' },
  tVeneers: { src: tVeneers, width: 800, height: 600, alt: 'A patient comparing tooth shades in a mirror', source: 'client' },
  tOrtho: { src: tOrtho, width: 800, height: 600, alt: 'A young patient receiving gentle dental care', source: 'client' },
  tWhitening: { src: tWhitening, width: 800, height: 600, alt: 'A relaxed patient during a cosmetic dental appointment', source: 'client' },
  tRootCanal: { src: tRootCanal, width: 800, height: 600, alt: 'A clinician using a precision instrument', source: 'client' },
  tPreventive: { src: tPreventive, width: 800, height: 600, alt: 'A routine dental appointment in a modern clinic', source: 'client' },
  heroSlide1: { src: heroSlide1, width: 2000, height: 1334, alt: 'A dentist gently examining a young boy in a calm treatment room', source: 'client' },
  heroSlide2: { src: heroSlide2, width: 1920, height: 1280, alt: 'A smiling dentist examining a relaxed patient during a check-up', source: 'client' },
  aboutHome: { src: aboutHome, width: 2000, height: 1333, alt: 'A dentist treating a smiling patient in a bright, modern clinic', source: 'client' },
  ourAttention: { src: ourAttention, width: 2000, height: 1333, alt: 'A smiling patient in protective glasses during careful treatment by two clinicians', source: 'client' },
  exceptionalCare: { src: exceptionalCare, width: 1333, height: 2000, alt: 'A dentist using a dental microscope while treating a reclining patient', source: 'client' },
  sGeneral: { src: sGeneral, width: 2000, height: 1333, alt: 'A dentist examining a patient’s teeth during a routine check-up', source: 'client' },
  sCosmetic: { src: sCosmetic, width: 2000, height: 1333, alt: 'A patient admiring her smile in a hand mirror after cosmetic treatment', source: 'client' },
  sRestorative: { src: sRestorative, width: 2000, height: 1333, alt: 'A clinician carrying out restorative treatment on a patient’s tooth', source: 'client' },
  sOrtho: { src: sOrtho, width: 2000, height: 1333, alt: 'Close view of a patient’s braces being adjusted', source: 'client' },
  sPediatric: { src: sPediatric, width: 2000, height: 1333, alt: 'A dentist gently examining a young girl while her mother looks on', source: 'client' },
  sEmergency: { src: sEmergency, width: 2000, height: 1333, alt: 'A patient with toothache speaking with a dental nurse', source: 'client' },
  // Secondary photos, used in the treatment finder's first three tabs
  sCosmetic2: { src: sCosmetic2, width: 1500, height: 1000, alt: 'A clinician using a curing light on a patient’s teeth while she wears protective glasses', source: 'client' },
  sOrtho2: { src: sOrtho2, width: 1500, height: 1000, alt: 'Close view of a clinician checking a patient’s braces', source: 'client' },
  sRestorative2: { src: sRestorative2, width: 1500, height: 1000, alt: 'A dentist treating a relaxed patient in the dental chair', source: 'client' },
  sCosmetic3: { src: sCosmetic3, width: 1500, height: 1000, alt: 'A dentist matching tooth shades with a shade guide beside a smiling patient', source: 'client' },
  sCosmetic4: { src: sCosmetic4, width: 1500, height: 1000, alt: 'A smiling patient in the dental chair with her dentist and dental nurse beside her', source: 'client' },
} satisfies Record<string, SiteImage>
