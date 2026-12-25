import { BUSINESS_CONFIG } from '../config/business.config';

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg = `Hi Iron District Fitness Jhansi! I am interested in joining / booking a free trial workout session. Please share details.`;
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}?text=${text}`;
}

export function getPhoneUrl(): string {
  return `tel:${BUSINESS_CONFIG.contact.phone}`;
}

export function getDirectionsUrl(): string {
  return BUSINESS_CONFIG.social.googleMaps;
}

export function getTrialWhatsAppUrl(formData: {
  fullName: string;
  phone: string;
  fitnessGoal: string;
  preferredSlot: string;
  preferredDate?: string;
  preferredProgram?: string;
}): string {
  const message = `🔥 *FREE TRIAL PASS REQUEST - IRON DISTRICT FITNESS JHANSI* 🔥\n\n` +
    `• *Name:* ${formData.fullName}\n` +
    `• *Phone:* ${formData.phone}\n` +
    `• *Goal:* ${formData.fitnessGoal}\n` +
    `• *Preferred Slot:* ${formData.preferredSlot}\n` +
    `• *Target Date:* ${formData.preferredDate || 'Earliest available'}\n` +
    `• *Program:* ${formData.preferredProgram || 'General Strength & Conditioning'}\n\n` +
    `Please confirm my slot. Thank you!`;
  
  return `https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getPlanWhatsAppUrl(planName: string, billingCycle: string, price: number): string {
  const message = `Hi Iron District Fitness Jhansi! I would like to enroll in the *${planName} Plan* (${billingCycle} - ₹${price.toLocaleString('en-IN')}). Please guide me through the registration and payment process.`;
  return `https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getTrainerWhatsAppUrl(trainerName: string, specialization: string): string {
  const message = `Hi Iron District Fitness! I am looking for 1-on-1 personal training with Coach *${trainerName}* for *${specialization}*. Are consultation slots available?`;
  return `https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
