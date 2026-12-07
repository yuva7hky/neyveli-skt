import { Container } from '@/components/ui/Container';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { CallButton } from '@/components/common/CallButton';
import { contactConfig } from '@/config/contactConfig';
import type { EnquiryPageContext } from '@/types/service.types';

interface ServiceEnquiryProps {
  context: EnquiryPageContext;
  title: string;
  description: string;
  whatsappLabel?: string;
}

export function ServiceEnquiry({
  context,
  title,
  description,
  whatsappLabel = 'Enquire on WhatsApp',
}: ServiceEnquiryProps) {
  return (
    <section aria-label="Service Enquiry" className="py-6 sm:py-10">
      <Container>
        <div className="clay-blush-panel flex flex-col items-center justify-between gap-5 p-6 text-center md:flex-row md:p-8 md:text-left">
          <div className="max-w-xl">
            <h2 className="font-display text-xl font-bold text-brand-maroon sm:text-2xl">
              {title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-brand-slate sm:text-sm">
              {description}
            </p>
            <p className="mt-2 text-xs font-semibold text-brand-ink">
              Call: {contactConfig.phoneDisplay} • WhatsApp: {contactConfig.whatsappDisplay} •{' '}
              {contactConfig.email}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <WhatsAppButton
              context={context}
              label={whatsappLabel}
              size="lg"
              className="w-full sm:w-auto"
            />
            <CallButton
              variant="pill"
              label="Call Now"
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
