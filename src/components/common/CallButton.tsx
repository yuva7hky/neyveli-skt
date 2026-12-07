import { Phone } from 'lucide-react';
import { contactConfig } from '@/config/contactConfig';
import { getTelHref } from '@/utils/formatters';

interface CallButtonProps {
  variant?: 'icon' | 'pill';
  label?: string;
  className?: string;
}

export function CallButton({
  variant = 'pill',
  label = 'Call Now',
  className = '',
}: CallButtonProps) {
  const telHref = getTelHref(contactConfig.phoneInternational);

  if (variant === 'icon') {
    return (
      <a
        href={telHref}
        aria-label={`Call ${contactConfig.shortName} at ${contactConfig.phoneDisplay}`}
        title={`Call ${contactConfig.phoneDisplay}`}
        className={`clay-button-primary flex h-10 w-10 items-center justify-center rounded-full sm:h-11 sm:w-11 ${className}`}
      >
        <Phone className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
      </a>
    );
  }

  return (
    <a
      href={telHref}
      className={`clay-button-primary inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold sm:text-base ${className}`}
    >
      <Phone className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
