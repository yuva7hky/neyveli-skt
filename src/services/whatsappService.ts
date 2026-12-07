import { contactConfig } from '@/config/contactConfig';
import type { EnquiryPageContext } from '@/types/service.types';

const PAGE_WHATSAPP_MESSAGES: Record<EnquiryPageContext, string> = {
  home: `Hello ${contactConfig.shortName},
I would like to enquire about your Travels, Goods Transportation, and Packers & Movers services.
Please share the available details.
Thank you.`,
  travels: `Hello ${contactConfig.shortName},
I am interested in your Travels services.
I would like to know more about the available AC / Non-AC vehicles, one-way drop taxi services, acting drivers, and vehicle hire options.
Please share the details.
Thank you.`,
  transport: `Hello ${contactConfig.shortName},
I am looking for Goods Transportation services.
I would like to enquire about the availability of Open Vehicles, Container Vehicles, and vehicle hiring options.
Please share the available vehicle details and further information.
Thank you.`,
  'packers-movers': `Hello ${contactConfig.shortName},
I would like to enquire about your Packers & Movers services.
Please share the available services, details, and pricing information.
Kindly contact me with further information.
Thank you.`,
  proprietor: `Hello ${contactConfig.shortName},
I visited the Proprietor & Association page and would like to connect regarding your travel, transport, or packers and movers services.
Please share your contact details and availability.
Thank you.`,
  contact: `Hello ${contactConfig.shortName},
I would like to get in touch regarding your services.
Please contact me with further information.
Thank you.`,
};

export function getWhatsAppMessage(
  context: EnquiryPageContext,
  specificSubject?: string,
): string {
  const baseMessage = PAGE_WHATSAPP_MESSAGES[context] ?? PAGE_WHATSAPP_MESSAGES.home;
  if (!specificSubject) {
    return baseMessage;
  }

  return `${baseMessage}\n\nSelected Service: ${specificSubject}`;
}

export function buildWhatsAppUrl(
  context: EnquiryPageContext,
  specificSubject?: string,
  customMessage?: string,
): string {
  const message = customMessage ?? getWhatsAppMessage(context, specificSubject);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${contactConfig.whatsappDigits}?text=${encodedMessage}`;
}

export function openWhatsAppEnquiry(
  context: EnquiryPageContext,
  specificSubject?: string,
  customMessage?: string,
): void {
  const url = buildWhatsAppUrl(context, specificSubject, customMessage);
  window.open(url, '_blank', 'noopener,noreferrer');
}
