import { CLINIC_CONFIG } from '../config/clinicData';

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage || CLINIC_CONFIG.whatsappDefaultMsg);
  return `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${msg}`;
}

export function getPhoneUrl(phoneNumber?: string): string {
  const cleanPhone = (phoneNumber || CLINIC_CONFIG.phone).replace(/\s+/g, '');
  return `tel:${cleanPhone}`;
}

export function getEmergencyPhoneUrl(): string {
  const cleanPhone = CLINIC_CONFIG.emergencyPhone.replace(/\s+/g, '');
  return `tel:${cleanPhone}`;
}

export function getGoogleMapsUrl(): string {
  return "https://maps.google.com/?q=Civil+Lines+Elite+Chauraha+Jhansi+Uttar+Pradesh";
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}
