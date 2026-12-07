import { useCallback } from 'react';
import {
  buildWhatsAppUrl,
  getWhatsAppMessage,
  openWhatsAppEnquiry,
} from '@/services/whatsappService';
import type { EnquiryPageContext } from '@/types/service.types';

export function useWhatsApp(defaultContext: EnquiryPageContext = 'home') {
  const getUrl = useCallback(
    (specificSubject?: string, customMessage?: string) =>
      buildWhatsAppUrl(defaultContext, specificSubject, customMessage),
    [defaultContext],
  );

  const getMessage = useCallback(
    (specificSubject?: string) => getWhatsAppMessage(defaultContext, specificSubject),
    [defaultContext],
  );

  const openEnquiry = useCallback(
    (specificSubject?: string, customMessage?: string) => {
      openWhatsAppEnquiry(defaultContext, specificSubject, customMessage);
    },
    [defaultContext],
  );

  return {
    getUrl,
    getMessage,
    openEnquiry,
  };
}
