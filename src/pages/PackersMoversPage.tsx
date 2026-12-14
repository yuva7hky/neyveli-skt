import { Helmet } from 'react-helmet-async';
import { ClipboardList } from 'lucide-react';
import { packersMoversAssets } from '@/config/assetConfig';
import { siteConfig } from '@/config/siteConfig';
import { packersMoversPageData } from '@/config/servicesConfig';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceHero } from '@/components/services/ServiceHero';
import { ServiceCard } from '@/components/services/ServiceCard';
import { ServiceGallery } from '@/components/services/ServiceGallery';
import { ServiceEnquiry } from '@/components/services/ServiceEnquiry';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';

export function PackersMoversPage() {
  return (
    <>
      <Helmet>
        <title>Packers &amp; Movers in Neyveli | SKT Transport &amp; Shifting</title>
        <meta
          name="description"
          content="Best packers and movers in Neyveli. Quality packing materials, protective wrapping, closed-container loading, and residential shifting by SKT."
        />
        <link rel="canonical" href={`${siteConfig.domain}/packers-movers`} />
      </Helmet>

      <ServiceHero
        heading={packersMoversPageData.heading}
        subheading={packersMoversPageData.subheading}
        description={packersMoversPageData.intro}
        context="packers-movers"
        enquiryLabel="Enquire Packers & Movers"
      />

      <section aria-label="Packers and Movers Services" className="py-4 sm:py-6">
        <Container>
          <SectionHeading
            title="Organized Packing & Shifting"
            subtitle="Careful wrapping, container loading, and doorstep relocation handled by our team."
            accentLines
            className="mb-6 sm:mb-8"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {packersMoversPageData.offerings.map((offering) => (
              <ServiceCard
                key={offering.id}
                offering={offering}
                context="packers-movers"
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Clean editable relocation checklist / placeholder section */}
      <section aria-label="Relocation Planning Details" className="py-4">
        <Container>
          <div className="clay-surface flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-3.5">
              <div className="clay-inset-well flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                <ClipboardList className="h-5 w-5 text-brand-maroon" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-brand-ink sm:text-lg">
                  Information Helpful for Your Shifting Enquiry
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-brand-slate sm:text-sm">
                  When contacting us, kindly share your pickup &amp; drop locations, preferred
                  moving date, home or office size, and any appliances or two-wheelers included
                  in the move so we can provide accurate service details.
                </p>
              </div>
            </div>
            <div className="w-full shrink-0 sm:w-auto">
              <WhatsAppButton
                context="packers-movers"
                subject="Share Move Details & Pricing Enquiry"
                label="Share Move Details"
                size="md"
                fullWidth
                className="sm:w-auto"
              />
            </div>
          </div>
        </Container>
      </section>

      <ServiceGallery
        title="Packing & Container Loading Gallery"
        subtitle="Real photographs from our wrapping, carton preparation, and closed-container shifting operations."
        assets={packersMoversAssets}
      />

      <ServiceEnquiry
        context="packers-movers"
        title="Planning a Household or Office Move?"
        description="Message us on WhatsApp or call directly to discuss packing requirements, container availability, and pricing details."
        whatsappLabel="Get Packers & Movers Info"
      />
    </>
  );
}
