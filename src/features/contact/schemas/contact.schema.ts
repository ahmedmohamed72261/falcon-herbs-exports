export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  company?: string;
  comments: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function validateContactForm(
  values: ContactFormValues
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }
  if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid business email.";
  }
  if (!values.comments.trim() || values.comments.trim().length < 10) {
    errors.comments = "Please include product specs, quantity, or destination port.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
