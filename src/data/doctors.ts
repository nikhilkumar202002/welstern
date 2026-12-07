/**
 * SPECIALISTS: placeholders only.
 * No doctor identities, qualifications or experience have been supplied.
 * Replace each entry with verified details and an approved portrait.
 */
export type Doctor = {
  id: string
  name: string | null
  designation: string | null
  specialisation: string | null
  portrait: string | null
  isPlaceholder: boolean
}

export const doctors: Doctor[] = [
  { id: 'specialist-1', name: null, designation: null, specialisation: 'Cosmetic & Restorative Dentistry', portrait: null, isPlaceholder: true },
  { id: 'specialist-2', name: null, designation: null, specialisation: 'Orthodontics', portrait: null, isPlaceholder: true },
  { id: 'specialist-3', name: null, designation: null, specialisation: 'Implant Dentistry', portrait: null, isPlaceholder: true },
]
