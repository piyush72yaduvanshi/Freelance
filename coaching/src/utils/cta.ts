import { ACADEMY_CONFIG } from '../config/academy.config';

export const getWhatsAppLink = (customMessage?: string): string => {
  const defaultText = "Hello Vidyarthi Edge Academy, I am interested in joining a new batch for competitive exam preparation. Please share batch timings and free demo class details.";
  const text = encodeURIComponent(customMessage || defaultText);
  return `https://wa.me/${ACADEMY_CONFIG.contact.whatsappNumber}?text=${text}`;
};

export const getPhoneLink = (phoneNumber?: string): string => {
  const phone = phoneNumber || ACADEMY_CONFIG.contact.phoneCall;
  return `tel:${phone}`;
};

export const getCourseInquiryWhatsApp = (courseTitle: string): string => {
  const msg = `Hello Vidyarthi Edge Academy, I would like to inquire about the ${courseTitle}. Please share syllabus, upcoming batch start date, and demo class schedule for Jhansi campus.`;
  return getWhatsAppLink(msg);
};
