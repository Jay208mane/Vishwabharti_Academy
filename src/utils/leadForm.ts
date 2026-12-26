export interface CallbackLeadInput {
  name: string;
  grade: string;
  phone: string;
  preferredTime: string;
  notes?: string;
}

export interface LeadValidationErrors {
  name?: 'nameRequired';
  grade?: 'gradeRequired';
  phone?: 'phoneInvalid';
  time?: 'timeRequired';
}

export interface LeadValidationResult {
  isValid: boolean;
  normalizedPhone: string;
  errors: LeadValidationErrors;
}

/**
 * Normalizes an Indian mobile number input by stripping spaces, dashes, +91, or leading 0.
 */
export function normalizeIndianPhone(rawPhone: string): string {
  const digitsOnly = rawPhone.replace(/\D/g, '');
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

/**
 * Validates callback lead fields client-side without substituting silent fallbacks.
 */
export function validateCallbackLead(input: CallbackLeadInput): LeadValidationResult {
  const errors: LeadValidationErrors = {};
  const trimmedName = input.name.trim();
  const normalizedPhone = normalizeIndianPhone(input.phone);

  if (trimmedName.length < 2) {
    errors.name = 'nameRequired';
  }
  if (!input.grade.trim()) {
    errors.grade = 'gradeRequired';
  }
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'phoneInvalid';
  }
  if (!input.preferredTime.trim()) {
    errors.time = 'timeRequired';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    normalizedPhone,
    errors,
  };
}

/**
 * Formats a structured admission enquiry message for WhatsApp / clipboard sharing.
 */
export function formatLeadSummaryText(
  input: CallbackLeadInput,
  normalizedPhone: string,
  academyName = 'Vishwabharati Academy, Korochi',
): string {
  const lines = [
    `Hello ${academyName} Admissions Desk,`,
    `I would like to request a callback:`,
    `• Name: ${input.name.trim()}`,
    `• Class / Program: ${input.grade.trim()}`,
    `• Mobile / WhatsApp: +91 ${normalizedPhone}`,
    `• Preferred Time: ${input.preferredTime.trim()}`,
  ];

  if (input.notes && input.notes.trim().length > 0) {
    lines.push(`• Note: ${input.notes.trim()}`);
  }

  return lines.join('\n');
}

/**
 * Builds a pre-filled wa.me link for instant lead routing to the academy owner's WhatsApp.
 */
export function buildWhatsAppLeadUrl(
  ownerWhatsappDigits: string,
  input: CallbackLeadInput,
  normalizedPhone: string,
  academyName = 'Vishwabharati Academy, Korochi',
): string {
  const cleanTarget = ownerWhatsappDigits.replace(/\D/g, '');
  const message = formatLeadSummaryText(input, normalizedPhone, academyName);
  return `https://wa.me/${cleanTarget}?text=${encodeURIComponent(message)}`;
}
