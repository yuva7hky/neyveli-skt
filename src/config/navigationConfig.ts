import type { NavItem } from '@/types/navigation.types';

export const navigationItems: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    shortLabel: 'HOME',
    path: '/home',
    iconName: 'Home',
    showInBottomNav: true,
    showInDrawer: true,
  },
  {
    id: 'travels',
    label: 'Travels',
    shortLabel: 'TRAVELS',
    path: '/travels',
    iconName: 'Car',
    showInBottomNav: true,
    showInDrawer: true,
  },
  {
    id: 'transport',
    label: 'Transport',
    shortLabel: 'TRANSPORT',
    path: '/transport',
    iconName: 'Truck',
    showInBottomNav: true,
    showInDrawer: true,
  },
  {
    id: 'packers-movers',
    label: 'Packers & Movers',
    shortLabel: 'PACK & MOV',
    path: '/packers-movers',
    iconName: 'Package',
    showInBottomNav: true,
    showInDrawer: true,
  },
  {
    id: 'proprietor',
    label: 'Proprietor / Association',
    shortLabel: 'PROP',
    path: '/proprietor',
    iconName: 'UserCheck',
    showInBottomNav: true,
    showInDrawer: true,
  },
  {
    id: 'contact',
    label: 'Contact',
    shortLabel: 'CONTACT',
    path: '/contact',
    iconName: 'PhoneCall',
    showInBottomNav: false,
    showInDrawer: true,
  },
];

export const bottomNavItems = navigationItems.filter((item) => item.showInBottomNav);
export const drawerNavItems = navigationItems.filter((item) => item.showInDrawer);
