import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ImageCardProps {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  badge?: string;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  priority?: boolean;
  onClick?: () => void;
}

export function ImageCard({
  src,
  alt,
  title,
  caption,
  badge,
  aspectClass = 'aspect-[4/3]',
  fit = 'cover',
  priority = false,
  onClick,
}: ImageCardProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <article
      className={`clay-surface overflow-hidden flex flex-col ${
        onClick ? 'clay-surface-interactive cursor-pointer' : ''
      }`}
      onClick={onClick}
    >
      <div
        className={`relative w-full overflow-hidden bg-brand-cream ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setHasError(true)}
            className={`h-full w-full ${
              fit === 'contain' ? 'object-contain p-2' : 'object-cover'
            } transition-transform duration-300 hover:scale-[1.02]`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-brand-blush/50 p-4 text-center text-xs text-brand-slate">
            <ImageOff className="h-6 w-6 text-brand-maroon/60" />
            <span>Image unavailable</span>
          </div>
        )}
        {badge && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-maroon/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm backdrop-blur-sm">
            {badge}
          </span>
        )}
      </div>

      {(title || caption) && (
        <div className="flex flex-1 flex-col justify-between p-4">
          {title && (
            <h3 className="font-display text-base font-bold text-brand-ink sm:text-lg">
              {title}
            </h3>
          )}
          {caption && (
            <p className="mt-1.5 text-xs leading-relaxed text-brand-slate sm:text-sm">
              {caption}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
