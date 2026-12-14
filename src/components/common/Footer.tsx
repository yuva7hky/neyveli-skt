import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, UserCheck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { contactConfig } from '@/config/contactConfig';
import { drawerNavItems } from '@/config/navigationConfig';
import { brandAssets } from '@/config/assetConfig';
import { buildWhatsAppUrl } from '@/services/whatsappService';
import { getMailtoHref, getTelHref } from '@/utils/formatters';
import { Container } from '@/components/ui/Container';

export function Footer() {
  return (
    <footer className="mt-8 border-t border-brand-maroon/10 bg-white/80 py-8">
      <Container>
        {/* Quick Contact Strip */}
        <div className="clay-blush-panel mb-8 grid grid-cols-1 divide-y divide-brand-maroon/15 px-4 py-3 text-xs sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 lg:text-sm">
          <a
            href={getTelHref()}
            className="flex items-center justify-center gap-2 py-2 font-semibold text-brand-ink transition-colors hover:text-brand-maroon sm:py-1"
          >
            <Phone className="h-4 w-4 shrink-0 text-brand-maroon" aria-hidden="true" />
            <span>Call: {contactConfig.phoneDisplay}</span>
          </a>

          <a
            href={buildWhatsAppUrl('home')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-2 font-semibold text-brand-ink transition-colors hover:text-brand-maroon sm:py-1"
          >
            <FaWhatsapp className="h-4 w-4 shrink-0 text-brand-maroon" aria-hidden="true" />
            <span>WhatsApp: {contactConfig.whatsappDisplay}</span>
          </a>

          <a
            href={getMailtoHref()}
            className="flex items-center justify-center gap-2 py-2 font-medium text-brand-ink transition-colors hover:text-brand-maroon sm:py-1"
          >
            <Mail className="h-4 w-4 shrink-0 text-brand-maroon" aria-hidden="true" />
            <span className="break-all">{contactConfig.email}</span>
          </a>

          <Link
            to="/proprietor"
            className="flex items-center justify-center gap-2 py-2 font-semibold text-brand-ink transition-colors hover:text-brand-maroon sm:py-1"
          >
            <UserCheck className="h-4 w-4 shrink-0 text-brand-maroon" aria-hidden="true" />
            <span>Prop: {contactConfig.proprietorName}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand Summary */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={brandAssets.sktLogo}
                alt="Neyveli SKT Logo"
                loading="lazy"
                className="h-11 w-auto object-contain"
              />
              <div>
                <h3 className="font-display text-base font-bold text-brand-maroon">
                  {contactConfig.shortName}
                </h3>
                <p className="text-xs text-brand-slate">
                  Travels, Transports, Packers &amp; Movers
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-brand-slate">
              Srikrishna Travels &amp; Transport (SKT Neyveli) • Reg. No:{' '}
              {contactConfig.registrationNumber} • GST No: {contactConfig.gstNumber} •{' '}
              {contactConfig.nlcilRegistration}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-brand-maroon">
              Quick Navigation
            </h4>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
              {drawerNavItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    className="font-medium text-brand-slate transition-colors hover:text-brand-maroon"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Address */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-brand-maroon">
              Office Address
            </h4>
            <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-brand-slate">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-maroon" aria-hidden="true" />
              <p>{contactConfig.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-brand-maroon/10 pt-4 text-center text-xs text-brand-slate">
          © {new Date().getFullYear()} {contactConfig.businessName}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
