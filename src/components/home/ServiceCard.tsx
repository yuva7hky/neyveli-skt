import { Link } from 'react-router-dom';
import { ArrowRight, Bus, CheckCircle2, PackageCheck, Truck } from 'lucide-react';
import type { ServiceCardSummary } from '@/types/service.types';

interface ServiceCardProps {
  service: ServiceCardSummary;
}

function renderServiceBadgeIcon(iconName: ServiceCardSummary['iconName']) {
  const props = { className: 'h-4 w-4 shrink-0', 'aria-hidden': true as const };
  switch (iconName) {
    case 'Bus':
      return <Bus {...props} />;
    case 'Truck':
      return <Truck {...props} />;
    case 'PackageCheck':
      return <PackageCheck {...props} />;
  }
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="clay-surface clay-surface-interactive flex h-full flex-col overflow-hidden p-4 sm:p-5">
      {/* Service Image inside soft blush frame */}
      <div className="relative overflow-hidden rounded-2xl bg-brand-blush/80 p-2">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        </div>
      </div>

      {/* Category Pill Badge */}
      <div className="-mt-4 flex justify-center">
        <span className="clay-button-primary relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-wide text-white shadow-md">
          {renderServiceBadgeIcon(service.iconName)}
          <span>{service.badge}</span>
        </span>
      </div>

      {/* Card Body */}
      <div className="mt-4 flex flex-1 flex-col text-center">
        <h3 className="font-display text-lg font-bold leading-snug text-brand-ink sm:text-xl">
          {service.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-brand-slate sm:text-sm">
          {service.description}
        </p>

        <ul className="mt-4 space-y-2 text-left">
          {service.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-xs font-medium text-brand-ink sm:text-sm"
            >
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-brand-maroon"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-1">
          <Link
            to={service.route}
            className="clay-button-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold sm:text-sm"
          >
            <span>{service.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
