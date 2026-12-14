import { Helmet } from 'react-helmet-async';
import { transportAssets } from '@/config/assetConfig';
import { siteConfig } from '@/config/siteConfig';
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
        <title>Goods Transport Service in Neyveli | SKT Transports</title>
        <meta
          name="description"
          content="Best goods transport service in Neyveli & Vadakuthu. Open vehicles, closed container trucks, pickups, and regular transport from Neyveli to Chennai, Pondicherry & Coimbatore."
        />
        <link rel="canonical" href={`${siteConfig.domain}/transport`} />
      </Helmet>

      <ServiceHero
        heading={transportPageData.heading}
        subheading={transportPageData.subheading}
        description={transportPageData.intro}
        context="transport"
        enquiryLabel="Enquire Transport on WhatsApp"
        highlightNote="Regular Transport Service: Neyveli to Chennai, Pondicherry & Coimbatore"
        secondaryHighlightNote="All Over India Vehicle Suppliers"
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
