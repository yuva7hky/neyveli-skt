import { homeServiceCards } from '@/config/servicesConfig';
import { Container } from '@/components/ui/Container';
import { ServiceCard } from '@/components/home/ServiceCard';

export function ServicesSection() {
  return (
    <section aria-label="Our Services" className="pb-8 sm:pb-12">
      <Container>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {homeServiceCards.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
