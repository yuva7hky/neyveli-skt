export type NavRoutePath =
  | '/'
  | '/home'
  | '/travels'
  | '/transport'
  | '/packers-movers'
  | '/proprietor'
  | '/contact';

export interface NavItem {
  id: string;
  label: string;
  shortLabel: string;
  path: NavRoutePath;
  iconName: 'Home' | 'Car' | 'Truck' | 'Package' | 'UserCheck' | 'PhoneCall';
  showInBottomNav: boolean;
  showInDrawer: boolean;
}
