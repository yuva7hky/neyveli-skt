import { CheckCircle2 } from 'lucide-react';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import type { EnquiryPageContext, ServiceOffering } from '@/types/service.types';

interface ServiceCardProps {
  offering: ServiceOffering;
  context: EnquiryPageContext;
}

export function ServiceCard({ offering, context }: ServiceCardProps) {
  return (
    <article className="clay-surface clay-surface-interactive flex h-full flex-col overflow-hidden p-4 sm:p-5">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-cream">
        <img
          src={offering.image.src}
          alt={offering.image.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
        />
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="font-display text-lg font-bold text-brand-ink sm:text-xl">
          {offering.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-brand-slate sm:text-sm">
          {offering.description}
        </p>

        <ul className="mt-4 space-y-1.5">
          {offering.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-center gap-2 text-xs font-medium text-brand-ink sm:text-sm"
            >
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-brand-maroon"
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 pt-2">
          <WhatsAppButton
            context={context}
            subject={offering.enquirySubject ?? offering.title}
            label="Enquire Now"
            size="sm"
            fullWidth
          />
        </div>
      </div>
    </article>
  );
}
