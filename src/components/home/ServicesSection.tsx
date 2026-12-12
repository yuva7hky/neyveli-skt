import { homeServiceCards } from '@/config/servicesConfig';
import { Container } from '@/components/ui/Container';
import { ServiceCard } from '@/components/home/ServiceCard';

export function ServicesSection() {
  return (
    <section aria-labelledby="home-services-heading" className="pb-8 sm:pb-12">
      <Container>
        <h2 id="home-services-heading" className="sr-only">
          Our Services in Neyveli: Travels, Goods Transport, and Packers &amp; Movers
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {homeServiceCards.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
