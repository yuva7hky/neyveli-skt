import { HeroBoard } from '@/components/home/HeroBoard';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { CallButton } from '@/components/common/CallButton';
import { contactConfig } from '@/config/contactConfig';
import type { EnquiryPageContext } from '@/types/service.types';

interface ServiceHeroProps {
  heading: string;
  subheading: string;
  description: string;
  context: EnquiryPageContext;
  enquiryLabel?: string;
}

export function ServiceHero({
  heading,
  subheading,
  description,
  context,
  enquiryLabel = 'Enquire Now on WhatsApp',
}: ServiceHeroProps) {
  return (
    <HeroBoard priority>
      <div className="flex flex-col items-center justify-center px-1 py-1 text-center sm:px-3 sm:py-3">
        <span className="inline-block rounded-full bg-brand-blush px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-brand-maroon sm:px-4 sm:py-1 sm:text-xs">
          Neyveli Sri Krishna
        </span>

        <h1 className="mt-1.5 font-display text-sm font-extrabold leading-tight text-brand-maroon sm:mt-3 sm:text-2xl md:text-3xl lg:text-4xl">
          {heading}
        </h1>

        <p className="mt-1 font-display text-[11px] font-semibold leading-snug text-brand-ink sm:mt-2 sm:text-lg lg:text-xl">
          {subheading}
        </p>

        <p className="mt-1.5 max-w-xl text-[10px] leading-snug text-brand-slate sm:mt-3 sm:text-sm sm:leading-relaxed lg:text-base">
          {description}
        </p>

        <div className="mt-3 flex w-full flex-col items-center justify-center gap-1.5 sm:mt-5 sm:w-auto sm:flex-row sm:gap-3">
          <WhatsAppButton
            context={context}
            label={enquiryLabel}
            size="sm"
            className="w-full justify-center text-[10.5px] sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm"
          />
          <CallButton
            variant="pill"
            label={`Call ${contactConfig.phoneDisplay}`}
            className="w-full justify-center px-3 py-1.5 text-[10.5px] sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm"
          />
        </div>
      </div>
    </HeroBoard>
  );
}
