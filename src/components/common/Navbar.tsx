import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Car,
  Home,
  Mail,
  Menu,
  Package,
  Phone,
  PhoneCall,
  Truck,
  UserCheck,
  X,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { brandAssets } from '@/config/assetConfig';
import { contactConfig } from '@/config/contactConfig';
import { drawerNavItems } from '@/config/navigationConfig';
import { CallButton } from '@/components/common/CallButton';
import { buildWhatsAppUrl } from '@/services/whatsappService';
import type { NavItem } from '@/types/navigation.types';
import { getMailtoHref, getTelHref } from '@/utils/formatters';

function renderDrawerIcon(iconName: NavItem['iconName']) {
  const iconProps = { className: 'h-4 w-4 shrink-0', 'aria-hidden': true as const };
  switch (iconName) {
    case 'Home':
      return <Home {...iconProps} />;
    case 'Car':
      return <Car {...iconProps} />;
    case 'Truck':
      return <Truck {...iconProps} />;
    case 'Package':
      return <Package {...iconProps} />;
    case 'UserCheck':
      return <UserCheck {...iconProps} />;
    case 'PhoneCall':
      return <PhoneCall {...iconProps} />;
  }
}

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="clay-navbar sticky top-0 z-40 w-full rounded-b-[1.35rem]">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2 sm:px-6 sm:py-2.5">
          {/* LEFT: Hamburger + SKT Logo */}
          <div className="flex items-center gap-2 justify-self-start sm:gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-brand-maroon transition-colors hover:bg-brand-blush focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-maroon"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>

            <Link
              to="/home"
              aria-label="Go to Neyveli Sri Krishna Travels Home"
              className="flex items-center"
            >
              <img
                src={brandAssets.sktLogo}
                alt="Neyveli SKT Emblem"
                className="h-8 w-auto object-contain sm:h-10 md:h-11"
              />
            </Link>
          </div>

          {/* CENTER: Visually centered Nav_Bar_logo */}
          <Link
            to="/home"
            className="flex items-center justify-center justify-self-center px-1"
            aria-label={contactConfig.businessName}
          >
            <img
              src={brandAssets.navBarLogo}
              alt="Neyveli Srikrishna Travels, Transport, Packers & Movers"
              className="h-9 w-auto max-w-[165px] object-contain sm:h-11 sm:max-w-[260px] md:h-12 md:max-w-[330px]"
            />
          </Link>

          {/* RIGHT: Call Now button */}
          <div className="flex items-center gap-2 justify-self-end">
            <a
              href={getTelHref()}
              className="clay-button-primary hidden items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold md:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {contactConfig.phoneDisplay}</span>
            </a>
            <div className="md:hidden">
              <CallButton variant="icon" />
            </div>
          </div>
        </div>
      </header>

      {/* Side Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              aria-label="Main navigation drawer"
              className="relative z-10 flex h-full w-[82%] max-w-xs flex-col justify-between bg-[#FDFBF7] shadow-2xl"
            >
              <div className="flex flex-col overflow-y-auto">
                <div className="flex items-center justify-between border-b border-brand-maroon/10 bg-white px-4 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={brandAssets.sktLogo}
                      alt="SKT Logo"
                      className="h-9 w-auto object-contain"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-brand-maroon">
                        {contactConfig.shortName}
                      </p>
                      <p className="truncate text-[11px] font-medium text-brand-slate">
                        Travels • Transport • Packers
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blush text-brand-maroon transition-colors hover:bg-brand-maroon hover:text-white"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="flex flex-col gap-1.5 p-3">
                  {drawerNavItems.map((item) => (
                    <NavLink
                      key={item.id}
                      to={item.path}
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all ${
                          isActive
                            ? 'clay-button-primary text-white'
                            : 'text-brand-ink hover:bg-brand-blush hover:text-brand-maroon'
                        }`
                      }
                    >
                      {renderDrawerIcon(item.iconName)}
                      <span>{item.label}</span>
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="border-t border-brand-maroon/10 bg-white/90 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-maroon">
                  Direct Contact
                </p>
                <div className="mt-2.5 space-y-2 text-xs text-brand-slate">
                  <a
                    href={getTelHref()}
                    className="flex items-center gap-2 font-semibold text-brand-ink hover:text-brand-maroon"
                  >
                    <Phone className="h-3.5 w-3.5 text-brand-maroon" aria-hidden="true" />
                    <span>Call: {contactConfig.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl('home')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-semibold text-brand-ink hover:text-brand-maroon"
                  >
                    <FaWhatsapp className="h-3.5 w-3.5 text-brand-maroon" aria-hidden="true" />
                    <span>WhatsApp: {contactConfig.whatsappDisplay}</span>
                  </a>
                  <a
                    href={getMailtoHref()}
                    className="flex items-center gap-2 break-all font-medium hover:text-brand-maroon"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-brand-maroon" aria-hidden="true" />
                    <span>{contactConfig.email}</span>
                  </a>
                  <p className="pt-1 text-[11px] font-medium text-brand-slate">
                    Prop: {contactConfig.proprietorName}
                  </p>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
