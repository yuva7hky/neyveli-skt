import { Globe, Route } from 'lucide-react';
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
  highlightNote?: string;
  secondaryHighlightNote?: string;
}

export function ServiceHero({
  heading,
  subheading,
  description,
  context,
  enquiryLabel = 'Enquire Now on WhatsApp',
  highlightNote,
  secondaryHighlightNote,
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

        {(highlightNote || secondaryHighlightNote) && (
          <div className="mt-3 flex w-full max-w-xl flex-col gap-2 sm:mt-5">
            {highlightNote && (
              <div className="clay-blush-panel flex w-full items-center justify-center gap-2 border border-brand-maroon/20 px-3 py-2 text-center shadow-sm sm:gap-2.5 sm:px-4 sm:py-2.5">
                <Route
                  className="hidden h-4 w-4 shrink-0 text-brand-maroon sm:block"
                  aria-hidden="true"
                />
                <p className="font-display text-[10.5px] font-bold leading-snug text-brand-maroon sm:text-sm">
                  {highlightNote}
                </p>
              </div>
            )}
            {secondaryHighlightNote && (
              <div className="clay-blush-panel flex w-full items-center justify-center gap-2 border border-brand-maroon/20 px-3 py-2 text-center shadow-sm sm:gap-2.5 sm:px-4 sm:py-2.5">
                <Globe
                  className="hidden h-4 w-4 shrink-0 text-brand-maroon sm:block"
                  aria-hidden="true"
                />
                <p className="font-display text-[10.5px] font-bold leading-snug text-brand-maroon sm:text-sm">
                  {secondaryHighlightNote}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </HeroBoard>
  );
}
