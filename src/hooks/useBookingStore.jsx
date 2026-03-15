import { createContext, useContext, useState } from 'react';
import { mockBookings } from '../data/data';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(mockBookings);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const addBooking = (booking) => {
    const id = 'BK' + String(Date.now()).slice(-6);
    const newBooking = { ...booking, id, status: 'confirmed' };
    setBookings(prev => [...prev, newBooking]);
    return id;
  };

  const isSlotBooked = (roomId, date, hour) => {
    return bookings.some(b =>
      b.roomId === roomId &&
      b.date === date &&
      hour >= b.startHour &&
      hour < b.startHour + b.duration
    );
  };

  const getRoomBookingsForDate = (roomId, date) => {
    return bookings.filter(b => b.roomId === roomId && b.date === date);
  };

  const getAllBookingsForDate = (date) => {
    return bookings.filter(b => b.date === date);
  };

  return (
    <BookingContext.Provider value={{
      bookings,
      addBooking,
      isSlotBooked,
      getRoomBookingsForDate,
      getAllBookingsForDate,
      toast,
      showToast,
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => useContext(BookingContext);
