import { BUSINESS_CONFIG } from '../config/businessConfig';

export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const getWhatsAppLink = (customMessage?: string): string => {
  const cleanPhone = BUSINESS_CONFIG.whatsapp.replace(/[^0-9]/g, '');
  const message = encodeURIComponent(customMessage || BUSINESS_CONFIG.whatsappDefaultMsg);
  return `https://wa.me/${cleanPhone}?text=${message}`;
};

export const getBookingWhatsAppLink = (details: {
  name: string;
  service: string;
  date: string;
  time: string;
  phone: string;
}): string => {
  const message = `Hello NOIRÉ STUDIO (Jhansi), I would like to confirm my appointment booking:
• Name: ${details.name}
• Phone: ${details.phone}
• Service: ${details.service}
• Date: ${details.date}
• Preferred Time: ${details.time}
Please confirm stylist availability. Thank you!`;

  return getWhatsAppLink(message);
};

export const getPhoneLink = (): string => {
  return `tel:${BUSINESS_CONFIG.phone.replace(/\s+/g, '')}`;
};

export const getEmailLink = (subject: string = 'Inquiry - NOIRÉ STUDIO'): string => {
  return `mailto:${BUSINESS_CONFIG.email}?subject=${encodeURIComponent(subject)}`;
};

export const getDirectionsLink = (): string => {
  return BUSINESS_CONFIG.address.googleMapsUrl;
};
