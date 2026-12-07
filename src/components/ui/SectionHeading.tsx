interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  accentLines?: boolean;
  align?: 'center' | 'left';
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  accentLines = false,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'text-center' : 'text-left'} ${className}`}>
      <div
        className={`flex items-center gap-3 ${
          isCentered ? 'justify-center' : 'justify-start'
        }`}
      >
        {accentLines && isCentered && (
          <span
            aria-hidden="true"
            className="hidden h-[2px] w-10 rounded-full bg-gradient-to-r from-transparent to-brand-red/70 sm:block"
          />
        )}
        <h2 className="font-display text-2xl font-bold text-brand-maroon sm:text-3xl">
          {title}
        </h2>
        {accentLines && (
          <span
            aria-hidden="true"
            className="hidden h-[2px] w-10 rounded-full bg-gradient-to-l from-transparent to-brand-red/70 sm:block"
          />
        )}
      </div>
      {subtitle && (
        <p
          className={`mt-2 text-sm text-brand-slate sm:text-base ${
            isCentered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
