import { proprietorAssets } from '@/config/assetConfig';
import { contactConfig } from '@/config/contactConfig';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ImageCard } from '@/components/ui/ImageCard';

export function AssociationGallery() {
  const { associationPhotos } = proprietorAssets;

  return (
    <section aria-labelledby="association-heading" className="pb-8 pt-4 sm:pb-12">
      <Container>
        <div className="mb-6 text-center">
          <span className="inline-block rounded-full bg-brand-blush px-4 py-1 text-xs font-bold uppercase tracking-wider text-brand-maroon">
            Association Members
          </span>
          <SectionHeading
            title={contactConfig.associationName}
            subtitle="The photographs displayed below represent the proprietor and association members according to the available photographs."
            className="mt-3"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {associationPhotos.map((photo) => (
            <ImageCard
              key={photo.id}
              src={photo.src}
              alt={photo.alt}
              title={photo.title}
              caption={photo.caption}
              badge="Association"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
