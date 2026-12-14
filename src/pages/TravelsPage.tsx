import { Helmet } from 'react-helmet-async';
import { travelsAssets } from '@/config/assetConfig';
import { siteConfig } from '@/config/siteConfig';
import { travelsPageData } from '@/config/servicesConfig';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceHero } from '@/components/services/ServiceHero';
import { ServiceCard } from '@/components/services/ServiceCard';
import { ServiceGallery } from '@/components/services/ServiceGallery';
import { ServiceEnquiry } from '@/components/services/ServiceEnquiry';

export function TravelsPage() {
  return (
    <>
      <Helmet>
        <title>Travel Services in Neyveli | SKT Travels &amp; Drop Taxi</title>
        <meta
          name="description"
          content="Best travels in Neyveli: AC and Non-AC tourist vehicles, one-way drop taxi Neyveli, acting driver services, Tempo Traveller, and coach hire by SKT Travels."
        />
        <link rel="canonical" href={`${siteConfig.domain}/travels`} />
      </Helmet>

      <ServiceHero
        heading={travelsPageData.heading}
        subheading={travelsPageData.subheading}
        description={travelsPageData.intro}
        context="travels"
        enquiryLabel="Enquire Travels on WhatsApp"
      />

      <section aria-label="Travel Services List" className="py-4 sm:py-6">
        <Container>
          <SectionHeading
            title="Our Travel Solutions"
            subtitle="Dependable tourist vehicles and driver services for local and outstation journeys."
            accentLines
            className="mb-6 sm:mb-8"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {travelsPageData.offerings.map((offering) => (
              <ServiceCard
                key={offering.id}
                offering={offering}
                context="travels"
              />
            ))}
          </div>
        </Container>
      </section>

      <ServiceGallery
        title="Travel Fleet Gallery"
        subtitle="Explore our available tourist sedans, Innova MPVs, and group traveller vehicles."
        assets={travelsAssets}
      />

      <ServiceEnquiry
        context="travels"
        title="Need a Tourist Vehicle or One-Way Drop?"
        description="Reach out directly on WhatsApp or call us to check vehicle availability for your trip dates and destination."
        whatsappLabel="Book / Enquire on WhatsApp"
      />
    </>
  );
}
