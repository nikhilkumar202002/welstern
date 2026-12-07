/**
 * SPECIALISTS: placeholders only.
 * No doctor identities, qualifications or experience have been supplied.
 * Replace each entry with verified details and an approved portrait.
 * Portraits are temporary Unsplash stock photos (not the clinic's staff).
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
  { id: 'specialist-1', name: null, designation: null, specialisation: 'Cosmetic & Restorative Dentistry', portrait: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&h=1067&fit=crop&crop=faces&q=80&auto=format', isPlaceholder: true },
  { id: 'specialist-2', name: null, designation: null, specialisation: 'Orthodontics', portrait: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&h=1067&fit=crop&crop=faces&q=80&auto=format', isPlaceholder: true },
  { id: 'specialist-3', name: null, designation: null, specialisation: 'Implant Dentistry', portrait: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=800&h=1067&fit=crop&crop=faces&q=80&auto=format', isPlaceholder: true },
]
