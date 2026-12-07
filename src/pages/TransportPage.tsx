import { Helmet } from 'react-helmet-async';
import { transportAssets } from '@/config/assetConfig';
import { contactConfig } from '@/config/contactConfig';
import { transportPageData } from '@/config/servicesConfig';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceHero } from '@/components/services/ServiceHero';
import { ServiceCard } from '@/components/services/ServiceCard';
import { ServiceGallery } from '@/components/services/ServiceGallery';
import { ServiceEnquiry } from '@/components/services/ServiceEnquiry';

export function TransportPage() {
  return (
    <>
      <Helmet>
        <title>Goods Transportation Services | {contactConfig.shortName}</title>
        <meta
          name="description"
          content="Open vehicles, closed container trucks, light commercial pickups, and heavy goods vehicle hiring from Neyveli Sri Krishna Transports."
        />
      </Helmet>

      <ServiceHero
        heading={transportPageData.heading}
        subheading={transportPageData.subheading}
        description={transportPageData.intro}
        context="transport"
        enquiryLabel="Enquire Transport on WhatsApp"
      />

      <section aria-label="Goods Transportation Offerings" className="py-4 sm:py-6">
        <Container>
          <SectionHeading
            title="Commercial & Freight Services"
            subtitle="Open and container goods vehicles available for local, regional, and inter-state transport."
            accentLines
            className="mb-6 sm:mb-8"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {transportPageData.offerings.map((offering) => (
              <ServiceCard
                key={offering.id}
                offering={offering}
                context="transport"
              />
            ))}
          </div>
        </Container>
      </section>

      <ServiceGallery
        title="Goods Transport Fleet Gallery"
        subtitle="Browse our open-body lorries, closed container trucks, pickups, and heavy haulage trailers."
        assets={transportAssets}
      />

      <ServiceEnquiry
        context="transport"
        title="Looking for Open or Container Goods Vehicles?"
        description="Contact our transport desk on WhatsApp or by phone with your load type, route, and vehicle requirement."
        whatsappLabel="Enquire Goods Transport"
      />
    </>
  );
}
