import { contactConfig } from '@/config/contactConfig';

export function getTelHref(phone: string = contactConfig.phoneInternational): string {
  return `tel:${phone.replace(/\s+/g, '')}`;
}

export function getMailtoHref(
  email: string = contactConfig.email,
  subject?: string,
): string {
  if (!subject) {
    return `mailto:${email}`;
  }
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export function formatPhoneDisplay(phone: string = contactConfig.phoneDisplay): string {
  return phone;
}
