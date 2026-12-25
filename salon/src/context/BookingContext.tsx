import React, { createContext, useContext, useState, ReactNode } from 'react';

interface BookingContextType {
  isOpen: boolean;
  preselectedService: string;
  preselectedStylist: string;
  openBooking: (serviceTitle?: string, stylistName?: string) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [preselectedStylist, setPreselectedStylist] = useState<string>('');

  const openBooking = (serviceTitle?: string, stylistName?: string) => {
    if (serviceTitle) setPreselectedService(serviceTitle);
    else setPreselectedService('');

    if (stylistName) setPreselectedStylist(stylistName);
    else setPreselectedStylist('');

    setIsOpen(true);
  };

  const closeBooking = () => {
    setIsOpen(false);
  };

  return (
    <BookingContext.Provider
      value={{
        isOpen,
        preselectedService,
        preselectedStylist,
        openBooking,
        closeBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBookingModal = (): BookingContextType => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookingModal must be used within a BookingProvider');
  }
  return context;
};
