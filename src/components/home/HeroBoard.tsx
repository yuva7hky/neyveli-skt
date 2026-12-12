import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { brandAssets } from '@/config/assetConfig';
import { contactConfig } from '@/config/contactConfig';
import { Container } from '@/components/ui/Container';

interface HeroBoardProps {
  priority?: boolean;
  children?: ReactNode;
}

export function HeroBoard({ priority = true, children }: HeroBoardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section aria-label="Business Board and Page Overview" className="pt-3 sm:pt-5">
      <Container>
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="clay-surface overflow-hidden p-2.5 sm:p-4 lg:p-5"
        >
          <div className="grid grid-cols-[44%_1fr] items-center gap-3 sm:grid-cols-[42%_1fr] sm:gap-6 lg:grid-cols-12 lg:gap-8">
            {/* LEFT: Complete uncropped Board image fitting without scrolling */}
            <div className="flex items-center justify-center overflow-hidden rounded-xl border border-brand-maroon/10 bg-white p-1 shadow-sm sm:rounded-2xl sm:p-1.5 lg:col-span-5">
              <img
                src={brandAssets.boardImage}
                alt={`${contactConfig.businessName} - Official Business Board in Vadakuthu, Neyveli`}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                className="block h-auto max-h-[38dvh] w-full object-contain sm:max-h-[50dvh] lg:max-h-[58dvh]"
              />
            </div>

            {/* RIGHT: Page-specific hero content */}
            <div className="min-w-0 lg:col-span-7">{children}</div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
