import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import AppointmentModal from '../components/common/AppointmentModal'

type Ctx = { openBooking: (treatment?: string) => void }
const BookingContext = createContext<Ctx>({ openBooking: () => {} })

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ open: boolean; treatment?: string }>({ open: false })
  const openBooking = useCallback((treatment?: string) => setState({ open: true, treatment }), [])
  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      <AppointmentModal open={state.open} treatment={state.treatment} onClose={() => setState({ open: false })} />
    </BookingContext.Provider>
  )
}

export const useBooking = () => useContext(BookingContext)
