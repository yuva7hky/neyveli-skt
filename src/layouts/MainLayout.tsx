import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Navbar } from '@/components/common/Navbar';
import { BottomNavigation } from '@/components/common/BottomNavigation';
import { Footer } from '@/components/common/Footer';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />

      <motion.main
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="main-content-safe-bottom flex-1"
      >
        {children}
        <Footer />
      </motion.main>

      <BottomNavigation />
    </div>
  );
}
