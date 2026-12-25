export function validateIndianPhone(phone: string): boolean {
  // Accepts standard 10 digit Indian numbers optionally prefixed with +91 or 0
  const cleanPhone = phone.replace(/[\s-()]/g, '');
  const pattern = /^(?:\+91|91|0)?[6-9]\d{9}$/;
  return pattern.test(cleanPhone);
}

export function validateEmail(email: string): boolean {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

export function validateRequired(value: string): boolean {
  return value.trim().length > 0;
}
