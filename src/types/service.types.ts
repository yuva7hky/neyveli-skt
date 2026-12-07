export type ServiceCategoryId = 'travels' | 'transport' | 'packers-movers';

export type EnquiryPageContext =
  | 'home'
  | 'travels'
  | 'transport'
  | 'packers-movers'
  | 'proprietor'
  | 'contact';

export interface GalleryAsset {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption?: string;
  category?: string;
}

export interface ServiceOffering {
  id: string;
  title: string;
  description: string;
  image: GalleryAsset;
  highlights: string[];
  enquirySubject?: string;
}

export interface ServiceCardSummary {
  id: ServiceCategoryId;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  route: '/travels' | '/transport' | '/packers-movers';
  image: string;
  imageAlt: string;
  iconName: 'Bus' | 'Truck' | 'PackageCheck';
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'CarFront' | 'ShieldCheck' | 'Truck' | 'Headset';
}
