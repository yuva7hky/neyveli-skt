import { BrowserRouter } from 'react-router-dom';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import { brandAssets } from '@/config/assetConfig';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { AppRoutes } from '@/routes/AppRoutes';

export function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <link rel="icon" type="image/png" href={brandAssets.sktLogo} />
      </Helmet>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <AppRoutes />
          <Toaster position="top-center" richColors closeButton />
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}

export default App;
