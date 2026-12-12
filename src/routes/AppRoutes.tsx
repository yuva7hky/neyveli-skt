import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { PageLoader } from '@/components/common/PageLoader';
import { IntroPage } from '@/pages/IntroPage';

const HomePage = lazy(() =>
  import('@/pages/HomePage').then((module) => ({ default: module.HomePage })),
);
const TravelsPage = lazy(() =>
  import('@/pages/TravelsPage').then((module) => ({ default: module.TravelsPage })),
);
const TransportPage = lazy(() =>
  import('@/pages/TransportPage').then((module) => ({ default: module.TransportPage })),
);
const PackersMoversPage = lazy(() =>
  import('@/pages/PackersMoversPage').then((module) => ({
    default: module.PackersMoversPage,
  })),
);
const ProprietorPage = lazy(() =>
  import('@/pages/ProprietorPage').then((module) => ({
    default: module.ProprietorPage,
  })),
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((module) => ({ default: module.ContactPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
);

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<IntroPage />} />

      <Route
        path="/home"
        element={
          <MainLayout>
            <Suspense fallback={<PageLoader message="Loading Home..." />}>
              <HomePage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="/travels"
        element={
          <MainLayout>
            <Suspense fallback={<PageLoader message="Loading Travels..." />}>
              <TravelsPage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="/transport"
        element={
          <MainLayout>
            <Suspense fallback={<PageLoader message="Loading Transport..." />}>
              <TransportPage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="/packers-movers"
        element={
          <MainLayout>
            <Suspense fallback={<PageLoader message="Loading Packers & Movers..." />}>
              <PackersMoversPage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="/proprietor"
        element={
          <MainLayout>
            <Suspense fallback={<PageLoader message="Loading Proprietor & Association..." />}>
              <ProprietorPage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="/prop"
        element={
          <MainLayout>
            <Suspense fallback={<PageLoader message="Loading Proprietor & Association..." />}>
              <ProprietorPage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="/about"
        element={
          <MainLayout>
            <Suspense fallback={<PageLoader message="Loading About SKT Neyveli..." />}>
              <ProprietorPage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="/contact"
        element={
          <MainLayout>
            <Suspense fallback={<PageLoader message="Loading Contact..." />}>
              <ContactPage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="*"
        element={
          <MainLayout>
            <Suspense fallback={<PageLoader />}>
              <NotFoundPage />
            </Suspense>
          </MainLayout>
        }
      />
    </Routes>
  );
}
