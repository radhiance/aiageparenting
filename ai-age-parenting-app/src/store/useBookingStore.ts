import { create } from 'zustand'

interface BookingState {
  isBookingModalOpen: boolean
  setBookingModalOpen: (isOpen: boolean) => void
}

export const useBookingStore = create<BookingState>((set) => ({
  isBookingModalOpen: false,
  setBookingModalOpen: (isOpen) => set({ isBookingModalOpen: isOpen }),
}))
