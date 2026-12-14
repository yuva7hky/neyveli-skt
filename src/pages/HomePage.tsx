import { Helmet } from 'react-helmet-async';
import { siteConfig } from '@/config/siteConfig';
import { HeroBoard } from '@/components/home/HeroBoard';
import { ServicesSection } from '@/components/home/ServicesSection';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { ContactCTA } from '@/components/home/ContactCTA';

interface HomePageProps {
  canonicalPath?: '/' | '/home';
}

export function HomePage({ canonicalPath = '/home' }: HomePageProps) {
  const { headingPrefix, headingHighlight, description } = siteConfig.introSection;
  const canonicalUrl =
    canonicalPath === '/' ? `${siteConfig.domain}/` : `${siteConfig.domain}/home`;

  return (
    <>
      <Helmet>
        <title>{siteConfig.title}</title>
        <meta name="description" content={siteConfig.description} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>

      <HeroBoard priority>
        <div className="flex flex-col items-center justify-center px-1 py-1 text-center sm:px-3 sm:py-3">
          <h1 className="font-display text-[13px] font-extrabold leading-tight text-brand-ink sm:text-2xl md:text-3xl lg:text-4xl">
            <span className="block">{headingPrefix}</span>
            <span className="relative mt-0.5 inline-block text-brand-maroon sm:mt-1">
              {headingHighlight}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                fill="none"
                className="mx-auto mt-0.5 h-1.5 w-28 sm:mt-1.5 sm:h-2.5 sm:w-56 lg:w-64"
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

          <p className="mt-2 max-w-xl text-[10.5px] leading-snug text-brand-slate sm:mt-4 sm:text-sm sm:leading-relaxed lg:text-base">
            {description}
          </p>
        </div>
      </HeroBoard>

      <div className="pt-5 sm:pt-8">
        <ServicesSection />
      </div>
      <WhyChooseUs />
      <ContactCTA context="home" />
    </>
  );
}
