import { ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useWhatsApp } from '@/hooks/useWhatsApp';
import type { EnquiryPageContext } from '@/types/service.types';

interface WhatsAppButtonProps {
  context: EnquiryPageContext;
  subject?: string;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  showArrow?: boolean;
  className?: string;
}

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-xs sm:text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-6 py-3 text-sm sm:text-base',
};

export function WhatsAppButton({
  context,
  subject,
  label = 'Enquire Now',
  size = 'md',
  fullWidth = false,
  showArrow = true,
  className = '',
}: WhatsAppButtonProps) {
  const { getUrl } = useWhatsApp(context);
  const href = getUrl(subject);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`clay-button-primary inline-flex items-center justify-center gap-2 rounded-full font-semibold ${SIZE_STYLES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <FaWhatsapp className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
      <span>{label}</span>
      {showArrow && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </a>
  );
}
