import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { Course } from '../types';

interface ModalContextType {
  isCounsellingOpen: boolean;
  selectedCourseForCounselling: string;
  openCounsellingModal: (courseTitle?: string) => void;
  closeCounsellingModal: () => void;
  selectedCourseDetail: Course | null;
  openCourseDetailModal: (course: Course) => void;
  closeCourseDetailModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isCounsellingOpen, setIsCounsellingOpen] = useState(false);
  const [selectedCourseForCounselling, setSelectedCourseForCounselling] = useState<string>('');
  const [selectedCourseDetail, setSelectedCourseDetail] = useState<Course | null>(null);

  const openCounsellingModal = (courseTitle: string = '') => {
    setSelectedCourseForCounselling(courseTitle);
    setIsCounsellingOpen(true);
  };

  const closeCounsellingModal = () => {
    setIsCounsellingOpen(false);
    setSelectedCourseForCounselling('');
  };

  const openCourseDetailModal = (course: Course) => {
    setSelectedCourseDetail(course);
  };

  const closeCourseDetailModal = () => {
    setSelectedCourseDetail(null);
  };

  return (
    <ModalContext.Provider
      value={{
        isCounsellingOpen,
        selectedCourseForCounselling,
        openCounsellingModal,
        closeCounsellingModal,
        selectedCourseDetail,
        openCourseDetailModal,
        closeCourseDetailModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = (): ModalContextType => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};
