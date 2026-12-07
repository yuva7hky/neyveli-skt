import { MapPin } from 'lucide-react';
import { travelsAssets } from '@/config/assetConfig';
import { siteConfig } from '@/config/siteConfig';
import { Container } from '@/components/ui/Container';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import type { EnquiryPageContext } from '@/types/service.types';

interface ContactCTAProps {
  context?: EnquiryPageContext;
  heading?: string;
  description?: string;
  buttonLabel?: string;
}

export function ContactCTA({
  context = 'home',
  heading = siteConfig.contactCta.heading,
  description = siteConfig.contactCta.description,
  buttonLabel = siteConfig.contactCta.buttonLabel,
}: ContactCTAProps) {
  return (
    <section aria-label="Contact Call to Action" className="py-6 sm:py-10">
      <Container>
        <div className="clay-blush-panel flex flex-col items-center justify-between gap-5 p-5 sm:flex-row sm:p-7">
          {/* Left visual using authentic SKT fleet photo */}
          <div className="flex items-center gap-4">
            <div className="relative hidden h-20 w-28 shrink-0 overflow-hidden rounded-2xl border border-brand-maroon/15 bg-white shadow-sm sm:block">
              <img
                src={travelsAssets[0].src}
                alt={travelsAssets[0].alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-maroon text-white shadow">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <div className="text-center sm:text-left">
              <h2 className="font-display text-lg font-bold text-brand-maroon sm:text-2xl">
                {heading}
              </h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-brand-slate sm:text-sm">
                {description}
              </p>
            </div>
          </div>

          <div className="w-full shrink-0 sm:w-auto">
            <WhatsAppButton
              context={context}
              label={buttonLabel}
              size="lg"
              fullWidth
              className="sm:w-auto"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
