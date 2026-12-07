import { CarFront, Headset, ShieldCheck, Truck } from 'lucide-react';
import { whyChooseUsItems } from '@/config/servicesConfig';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { WhyChooseUsItem } from '@/types/service.types';

function renderFeatureIcon(iconName: WhyChooseUsItem['iconName']) {
  const props = { className: 'h-6 w-6 text-brand-maroon sm:h-7 sm:w-7', 'aria-hidden': true as const };
  switch (iconName) {
    case 'CarFront':
      return <CarFront {...props} />;
    case 'ShieldCheck':
      return <ShieldCheck {...props} />;
    case 'Truck':
      return <Truck {...props} />;
    case 'Headset':
      return <Headset {...props} />;
  }
}

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-choose-us-heading" className="py-6 sm:py-10">
      <Container>
        <SectionHeading title="Why Choose Us?" accentLines className="mb-6 sm:mb-8" />

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {whyChooseUsItems.map((item) => (
            <div
              key={item.id}
              className="clay-surface clay-surface-interactive flex flex-col items-center p-4 text-center sm:p-5"
            >
              <div className="clay-inset-well mb-3 flex h-12 w-12 items-center justify-center rounded-2xl sm:h-14 sm:w-14">
                {renderFeatureIcon(item.iconName)}
              </div>
              <h3 className="font-display text-sm font-bold leading-snug text-brand-ink sm:text-base">
                {item.title}
              </h3>
              <p className="mt-1.5 hidden text-xs leading-relaxed text-brand-slate sm:block">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
