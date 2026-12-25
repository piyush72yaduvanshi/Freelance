export interface FormErrors {
  name?: string;
  phone?: string;
  course?: string;
  preferredBatch?: string;
  targetYear?: string;
}

export const validateLeadForm = (data: {
  name: string;
  phone: string;
  course: string;
  preferredBatch: string;
  targetYear: string;
}): FormErrors => {
  const errors: FormErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Please enter your full name";
  }

  const phoneRegex = /^[6-9]\d{9}$/;
  const cleanPhone = data.phone.replace(/\D/g, '');
  if (!cleanPhone) {
    errors.phone = "Please enter your 10-digit mobile number";
  } else if (!phoneRegex.test(cleanPhone)) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number";
  }

  if (!data.course || data.course === "") {
    errors.course = "Please select a target exam / course";
  }

  if (!data.preferredBatch || data.preferredBatch === "") {
    errors.preferredBatch = "Please select your preferred batch timing";
  }

  return errors;
};
