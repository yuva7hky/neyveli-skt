import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { brandAssets } from '@/config/assetConfig';
import { Button } from '@/components/ui/Button';
import { MainLayout } from '@/layouts/MainLayout';
import { HomePage } from '@/pages/HomePage';

export function IntroPage() {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const goToHome = useCallback(() => {
    navigate('/home', { replace: true });
  }, [navigate]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = window.setTimeout(goToHome, 600);
      return () => window.clearTimeout(timer);
    }

    const videoEl = videoRef.current;
    if (!videoEl) {
      return;
    }

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setAutoplayBlocked(true);
      });
    }
  }, [prefersReducedMotion, goToHome]);

  return (
    <>
      {/* Render full semantic Home content in DOM for search crawlers on / */}
      <MainLayout>
        <HomePage canonicalPath="/" />
      </MainLayout>

      {/* Full-viewport white intro video overlay for visitors */}
      <div
        role="region"
        aria-label="Neyveli Sri Krishna Travels intro presentation"
        className="fixed inset-0 z-50 flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-white p-0"
      >
        {prefersReducedMotion ? (
          <div className="flex max-w-md flex-col items-center px-6 text-center">
            <img
              src={brandAssets.sktLogo}
              alt="SKT - Sri Krishna Travels Neyveli Logo"
              className="h-36 w-auto object-contain sm:h-44"
            />
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              src={brandAssets.introVideo}
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={goToHome}
              onError={goToHome}
              aria-label="Neyveli Sri Krishna Travels intro video"
              className="h-auto max-h-[100dvh] w-full bg-white object-contain md:h-full md:w-full"
            />

            {autoplayBlocked && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 px-6 text-center">
                <img
                  src={brandAssets.sktLogo}
                  alt="SKT - Sri Krishna Travels Neyveli Logo"
                  className="h-32 w-auto object-contain sm:h-40"
                />
                <Button onClick={goToHome} size="lg" className="mt-6">
                  <span>Enter Website</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
