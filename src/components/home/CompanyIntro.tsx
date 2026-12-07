import { siteConfig } from '@/config/siteConfig';
import { Container } from '@/components/ui/Container';

export function CompanyIntro() {
  const { headingPrefix, headingHighlight, description } = siteConfig.introSection;

  return (
    <section aria-labelledby="company-intro-heading" className="py-7 sm:py-10">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h1
            id="company-intro-heading"
            className="font-display text-2xl font-extrabold leading-tight text-brand-ink sm:text-3xl md:text-4xl"
          >
            <span className="block">{headingPrefix}</span>
            <span className="relative mt-1 inline-block text-brand-maroon">
              {headingHighlight}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                fill="none"
                className="mx-auto mt-1 h-2.5 w-48 sm:w-64"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 8.5C74 2.5 224 2.5 296 7.5"
                  stroke="#A31621"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-brand-slate sm:mt-4 sm:text-base md:text-lg">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
