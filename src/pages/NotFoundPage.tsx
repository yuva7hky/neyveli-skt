import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Home } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { contactConfig } from '@/config/contactConfig';

export function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | {contactConfig.shortName}</title>
      </Helmet>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="clay-surface mx-auto max-w-lg p-8 text-center">
            <p className="font-display text-5xl font-extrabold text-brand-maroon">404</p>
            <h1 className="mt-3 font-display text-2xl font-bold text-brand-ink">
              Page Not Found
            </h1>
            <p className="mt-2 text-sm text-brand-slate">
              The page you are looking for does not exist or has been moved.
            </p>
            <div className="mt-6">
              <Link
                to="/home"
                className="clay-button-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>Return to Home</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
