export interface ValidationErrors {
  [key: string]: string;
}

export const validateIndianPhone = (phone: string): boolean => {
  // Accepts 10-digit mobile number, with optional +91 or 0 prefix
  const cleaned = phone.replace(/[\s-]/g, '');
  const indianPhoneRegex = /^(?:\+91|91|0)?[6-9]\d{9}$/;
  return indianPhoneRegex.test(cleaned);
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

export const validateBookingForm = (data: {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
}): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters)';
  }

  if (!data.phone || !validateIndianPhone(data.phone)) {
    errors.phone = 'Please enter a valid 10-digit mobile number (e.g. 9876543210)';
  }

  if (!data.service || data.service.trim() === '') {
    errors.service = 'Please select a salon service';
  }

  if (!data.date) {
    errors.date = 'Please select your preferred appointment date';
  } else {
    const selectedDate = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      errors.date = 'Appointment date cannot be in the past';
    }
  }

  if (!data.time || data.time.trim() === '') {
    errors.time = 'Please select a preferred time slot';
  }

  return errors;
};

export const validateContactForm = (data: {
  name: string;
  phone: string;
  email: string;
  message: string;
}): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Please enter your name';
  }

  if (!data.phone || !validateIndianPhone(data.phone)) {
    errors.phone = 'Please enter a valid mobile number';
  }

  if (!data.email || !validateEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Please provide details about your inquiry (minimum 10 characters)';
  }

  return errors;
};
