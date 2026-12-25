import React, { createContext, useContext, useState } from 'react';

interface AppointmentModalContextType {
  isOpen: boolean;
  selectedTreatmentId?: string;
  selectedDoctorId?: string;
  openBookingModal: (options?: { treatmentId?: string; doctorId?: string }) => void;
  closeBookingModal: () => void;
}

const AppointmentModalContext = createContext<AppointmentModalContextType | undefined>(undefined);

export const AppointmentModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string | undefined>();
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | undefined>();

  const openBookingModal = (options?: { treatmentId?: string; doctorId?: string }) => {
    setSelectedTreatmentId(options?.treatmentId);
    setSelectedDoctorId(options?.doctorId);
    setIsOpen(true);
  };

  const closeBookingModal = () => {
    setIsOpen(false);
  };

  return (
    <AppointmentModalContext.Provider
      value={{
        isOpen,
        selectedTreatmentId,
        selectedDoctorId,
        openBookingModal,
        closeBookingModal
      }}
    >
      {children}
    </AppointmentModalContext.Provider>
  );
};

export const useAppointmentModal = () => {
  const context = useContext(AppointmentModalContext);
  if (!context) {
    throw new Error('useAppointmentModal must be used within an AppointmentModalProvider');
  }
  return context;
};
