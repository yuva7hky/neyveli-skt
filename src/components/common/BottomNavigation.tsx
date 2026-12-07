import { NavLink } from 'react-router-dom';
import { Car, Home, Package, Truck, User } from 'lucide-react';
import { bottomNavItems } from '@/config/navigationConfig';
import type { NavItem } from '@/types/navigation.types';

function renderBottomIcon(iconName: NavItem['iconName'], isActive: boolean) {
  const baseClass = `h-5 w-5 transition-transform duration-200 ${
    isActive ? 'scale-110 text-white' : 'text-white/85'
  }`;

  switch (iconName) {
    case 'Home':
      return <Home className={baseClass} aria-hidden="true" />;
    case 'Car':
      return <Car className={baseClass} aria-hidden="true" />;
    case 'Truck':
      return <Truck className={baseClass} aria-hidden="true" />;
    case 'Package':
      return <Package className={baseClass} aria-hidden="true" />;
    case 'UserCheck':
    default:
      return <User className={baseClass} aria-hidden="true" />;
  }
}

export function BottomNavigation() {
  return (
    <nav
      aria-label="Primary bottom navigation"
      className="clay-bottom-nav fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="mx-auto grid max-w-4xl grid-cols-5 divide-x divide-white/20">
        {bottomNavItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) =>
              `relative flex min-h-[60px] flex-col items-center justify-center gap-1 px-1 py-2 text-center transition-colors duration-200 ${
                isActive
                  ? 'bg-white/15 text-white'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 h-1 w-10 rounded-b-full bg-brand-gold shadow-sm"
                  />
                )}
                {renderBottomIcon(item.iconName, isActive)}
                <span
                  className={`truncate text-[10px] font-bold tracking-wide sm:text-xs ${
                    isActive ? 'text-white' : 'text-white/90'
                  }`}
                >
                  {item.shortLabel}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
