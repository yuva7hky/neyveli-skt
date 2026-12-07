import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ImageCard } from '@/components/ui/ImageCard';
import type { GalleryAsset } from '@/types/service.types';

interface ServiceGalleryProps {
  title: string;
  subtitle: string;
  assets: GalleryAsset[];
  enableCategoryFilter?: boolean;
}

export function ServiceGallery({
  title,
  subtitle,
  assets,
  enableCategoryFilter = true,
}: ServiceGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxAsset, setLightboxAsset] = useState<GalleryAsset | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(assets.map((item) => item.category).filter(Boolean) as string[]),
    );
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [assets]);

  const visibleAssets = useMemo(() => {
    if (selectedCategory === 'All') {
      return assets;
    }
    return assets.filter((item) => item.category === selectedCategory);
  }, [assets, selectedCategory]);

  return (
    <section className="py-6 sm:py-10">
      <Container>
        <SectionHeading
          title={title}
          subtitle={subtitle}
          accentLines
          className="mb-6"
        />

        {enableCategoryFilter && categories.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'clay-button-primary text-white'
                      : 'clay-button-secondary text-brand-maroon'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {visibleAssets.map((item) => (
            <ImageCard
              key={item.id}
              src={item.src}
              alt={item.alt}
              title={item.title}
              caption={item.caption}
              badge={item.category}
              onClick={() => setLightboxAsset(item)}
            />
          ))}
        </div>
      </Container>

      {/* Lightbox Modal for full uncropped image view */}
      {lightboxAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxAsset.title}
          onClick={() => setLightboxAsset(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="clay-surface relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden bg-white p-3 sm:p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxAsset(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-brand-maroon text-white shadow-md hover:bg-brand-dark"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex max-h-[70vh] items-center justify-center overflow-hidden rounded-xl bg-brand-cream">
              <img
                src={lightboxAsset.src}
                alt={lightboxAsset.alt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="mt-3 px-1 text-center">
              <h3 className="font-display text-base font-bold text-brand-ink sm:text-lg">
                {lightboxAsset.title}
              </h3>
              {lightboxAsset.caption && (
                <p className="mt-1 text-xs text-brand-slate sm:text-sm">
                  {lightboxAsset.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
