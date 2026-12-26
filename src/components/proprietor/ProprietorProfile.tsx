import { Award, Building2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { proprietorAssets } from '@/config/assetConfig';
import { contactConfig } from '@/config/contactConfig';
import { Container } from '@/components/ui/Container';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { CallButton } from '@/components/common/CallButton';
import { buildWhatsAppUrl } from '@/services/whatsappService';
import { getMailtoHref, getTelHref } from '@/utils/formatters';

export function ProprietorProfile() {
  const { proprietorOffice, proprietorPortrait, proprietorStageTrophy } = proprietorAssets;

  return (
    <section aria-labelledby="proprietor-heading" className="py-6 sm:py-10">
      <Container>
        <div className="clay-surface overflow-hidden p-5 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Proprietor Photographs: Office first, followed by the 2 remaining photos below */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-brand-maroon/10 bg-brand-cream shadow-sm sm:col-span-2">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={proprietorOffice.src}
                    alt={proprietorOffice.alt}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="p-2.5 text-center text-[11px] font-medium text-brand-slate">
                  {proprietorOffice.caption}
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-brand-maroon/10 bg-brand-cream shadow-sm">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={proprietorPortrait.src}
                    alt={proprietorPortrait.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="p-2.5 text-center text-[11px] font-medium text-brand-slate">
                  {proprietorPortrait.caption}
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-brand-maroon/10 bg-brand-cream shadow-sm">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={proprietorStageTrophy.src}
                    alt={proprietorStageTrophy.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="p-2.5 text-center text-[11px] font-medium text-brand-slate">
                  {proprietorStageTrophy.caption}
                </p>
              </div>
            </div>

            {/* Proprietor Verified Details */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-blush px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-maroon">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Proprietor</span>
              </span>

              <h2
                id="proprietor-heading"
                className="mt-3 font-display text-2xl font-extrabold text-brand-ink sm:text-3xl"
              >
                S. Krishnamoorthy
              </h2>
              <p className="mt-1 font-display text-base font-semibold text-brand-maroon sm:text-lg">
                {contactConfig.proprietorTitle}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-brand-slate sm:text-sm">
                Leading {contactConfig.businessName} with dedicated coordination across tourist
                vehicle services, commercial goods transportation, and household packing &amp;
                moving operations from Neyveli, Tamil Nadu.
              </p>

              <div className="mt-5 space-y-2.5 rounded-2xl bg-brand-blush/60 p-4 text-xs sm:text-sm">
                <a
                  href={getTelHref()}
                  className="flex items-center gap-2.5 font-semibold text-brand-ink hover:text-brand-maroon"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-maroon" aria-hidden="true" />
                  <span>Call: {contactConfig.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl('proprietor')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-semibold text-brand-ink hover:text-brand-maroon"
                >
                  <FaWhatsapp className="h-4 w-4 shrink-0 text-brand-maroon" aria-hidden="true" />
                  <span>WhatsApp: {contactConfig.whatsappDisplay}</span>
                </a>
                <div className="flex items-center gap-2.5 text-brand-ink">
                  <Mail className="h-4 w-4 shrink-0 text-brand-maroon" aria-hidden="true" />
                  <a
                    href={getMailtoHref()}
                    className="break-all font-medium hover:text-brand-maroon"
                  >
                    {contactConfig.email}
                  </a>
                </div>
                <div className="flex items-start gap-2.5 text-brand-slate">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-maroon" aria-hidden="true" />
                  <span>
                    GST No: {contactConfig.gstNumber} • Reg No: {contactConfig.registrationNumber} •{' '}
                    {contactConfig.nlcilRegistration}
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-brand-slate">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-maroon" aria-hidden="true" />
                  <span>{contactConfig.address}</span>
                </div>
                <div className="flex items-start gap-2.5 text-brand-slate">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-maroon" aria-hidden="true" />
                  <span>{contactConfig.associationName}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton
                  context="proprietor"
                  label="Connect on WhatsApp"
                  size="md"
                />
                <CallButton variant="pill" label={`Call ${contactConfig.phoneDisplay}`} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
