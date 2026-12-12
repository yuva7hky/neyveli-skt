import {
  packersMoversAssets,
  transportAssets,
  travelsAssets,
} from '@/config/assetConfig';
import type {
  ServiceCardSummary,
  ServiceOffering,
  WhyChooseUsItem,
} from '@/types/service.types';

export const homeServiceCards: ServiceCardSummary[] = [
  {
    id: 'travels',
    badge: 'TRAVELS',
    title: 'Travel with Comfort. Arrive with Confidence.',
    description:
      'Discover reliable travel solutions with a wide range of AC and Non-AC vehicles for your journeys.',
    highlights: [
      'AC / Non-AC Vehicles',
      'One-Way Drop Taxi',
      'Acting Drivers',
      'Vehicle Hire',
    ],
    ctaLabel: 'Explore Travels',
    route: '/travels',
    image: travelsAssets[1].src,
    imageAlt: travelsAssets[1].alt,
    iconName: 'Bus',
  },
  {
    id: 'transport',
    badge: 'TRANSPORT',
    title: 'Moving Goods. Delivering Trust.',
    description:
      'Reliable goods transportation solutions with open and container vehicles to support your business needs.',
    highlights: ['Open Vehicles', 'Container Vehicles', 'Goods Transport'],
    ctaLabel: 'Explore Transport',
    route: '/transport',
    image: transportAssets[0].src,
    imageAlt: transportAssets[0].alt,
    iconName: 'Truck',
  },
  {
    id: 'packers-movers',
    badge: 'PACKERS & MOVERS',
    title: 'Every Move, Handled with Care.',
    description:
      "Explore Sri Krishna's packing and moving solutions for a smooth and organized relocation experience.",
    highlights: ['Protective Wrapping', 'Container Loading', 'Organized Shifting'],
    ctaLabel: 'Explore Packers & Movers',
    route: '/packers-movers',
    image: packersMoversAssets[1].src,
    imageAlt: packersMoversAssets[1].alt,
    iconName: 'PackageCheck',
  },
];

export const whyChooseUsItems: WhyChooseUsItem[] = [
  {
    id: 'multiple-vehicles',
    title: 'Multiple Vehicle Options',
    description: 'Sedans, MPVs, group travellers, open trucks, pickups, and closed containers.',
    iconName: 'CarFront',
  },
  {
    id: 'reliable-service',
    title: 'Reliable Service',
    description: 'Dependable scheduling and accountable coordination from start to finish.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'flexible-transport',
    title: 'Flexible Transportation Solutions',
    description: 'Tailored vehicle hire and shifting arrangements for personal and business needs.',
    iconName: 'Truck',
  },
  {
    id: 'customer-support',
    title: 'Customer-Focused Support',
    description: 'Direct communication via phone and WhatsApp for prompt assistance.',
    iconName: 'Headset',
  },
];

export const travelsPageData = {
  heading: 'Travel Services',
  subheading: 'Comfortable Journeys. Reliable Travel Solutions.',
  intro:
    'Whether you need a comfortable sedan, an outstation family MPV, a group traveller van, or an experienced acting driver, Neyveli Sri Krishna Travels provides dependable travel options tailored to your schedule.',
  offerings: [
    {
      id: 'tourist-vehicles',
      title: 'All Kinds of Tourist Vehicles – AC / Non-AC',
      description:
        'Clean, well-maintained tourist cars, MPVs, and group traveller vans in both AC and Non-AC options for family trips, pilgrim tours, and business travel.',
      image: travelsAssets[1],
      highlights: ['AC & Non-AC Options', 'Sedans, Innova MPVs & Urbania Vans', 'Family & Group Tours'],
      enquirySubject: 'Tourist Vehicles (AC / Non-AC)',
    },
    {
      id: 'one-way-drop-taxi',
      title: 'One-Way Drop Taxi Services',
      description:
        'Convenient point-to-point one-way drop taxi services from Neyveli and surrounding regions without paying unnecessary return-trip charges.',
      image: travelsAssets[0],
      highlights: ['Point-to-Point Drop', 'Clean Sedan Fleet', 'Prompt Pickup'],
      enquirySubject: 'One-Way Drop Taxi Services',
    },
    {
      id: 'acting-driver',
      title: 'Acting Driver Services',
      description:
        'Reliable and experienced acting drivers available for your personal or family vehicles for local errands and outstation journeys.',
      image: travelsAssets[3],
      highlights: ['Experienced Drivers', 'Local & Outstation Trips', 'Flexible Timing'],
      enquirySubject: 'Acting Driver Services',
    },
    {
      id: 'vehicle-hire',
      title: 'Vehicle Hire Services',
      description:
        'Flexible vehicle hire plans for daily travel, corporate visits, events, and multi-day outstation itineraries.',
      image: travelsAssets[2],
      highlights: ['Daily & Multi-Day Hire', 'Event & Corporate Travel', 'Spacious Group Seating'],
      enquirySubject: 'Vehicle Hire Services',
    },
    {
      id: 'multiple-travel-options',
      title: 'Multiple Vehicle Options for Different Travel Needs',
      description:
        'Choose from compact sedans, spacious MPVs, executive vans, or tourist coach buses based on your passenger count and trip itinerary.',
      image: travelsAssets[4],
      highlights: ['Solo & Family Rides', 'Tourist Coaches & Buses', 'Luggage Carrier Support'],
      enquirySubject: 'Multiple Vehicle Options',
    },
    {
      id: 'tempo-traveller-group-vans',
      title: 'Tempo Traveller & Group Van Services',
      description:
        'Spacious Force Tempo Traveller vans with curtained windows and comfortable group seating for family outings, temple tours, and corporate travel.',
      image: travelsAssets[5],
      highlights: ['Comfortable Group Seating', 'Curtained Cabin Windows', 'Family & Pilgrimage Trips'],
      enquirySubject: 'Tempo Traveller & Group Van Services',
    },
  ] satisfies ServiceOffering[],
};

export const transportPageData = {
  heading: 'Goods Transportation Services',
  subheading: 'Reliable Transport Solutions for Every Load.',
  intro:
    'Neyveli Sri Krishna Transports provides dependable goods vehicle suppliers, transport contractors, and fleet coordination with open-body trucks, light pickups, closed containers, and flatbed trailers.',
  offerings: [
    {
      id: 'all-goods-transport',
      title: 'All Kinds of Goods Transportation',
      description:
        'Comprehensive goods transport coordination for commercial consignments, industrial cargo, agricultural supplies, and regional or inter-state deliveries.',
      image: transportAssets[3],
      highlights: ['Regional & Inter-State', 'Fleet Owner Network', 'Dependable Dispatch'],
      enquirySubject: 'All Kinds of Goods Transportation',
    },
    {
      id: 'open-vehicle',
      title: 'Open Vehicle Availability',
      description:
        'Open-body pickups, Eicher and Tata medium trucks, and heavy multi-axle open lorries suited for machinery, construction material, and tarpaulin-covered loads.',
      image: transportAssets[4],
      highlights: ['Pickups to Multi-Axle Lorries', 'Tarpaulin Load Support', 'Easy Side & Top Loading'],
      enquirySubject: 'Open Vehicle Availability',
    },
    {
      id: 'container-vehicle',
      title: 'Container Vehicle Availability',
      description:
        'Enclosed weather-protected container trucks and long-chassis container carriers that safeguard high-value, packaged, and moisture-sensitive cargo.',
      image: transportAssets[0],
      highlights: ['Weather-Protected Body', 'Standard & Long Containers', 'Lockable Transit'],
      enquirySubject: 'Container Vehicle Availability',
    },
    {
      id: 'goods-vehicle-hiring',
      title: 'Goods Vehicle Hiring Services',
      description:
        'Flexible goods vehicle hiring across light commercial pickups, medium trucks, heavy trailers, and National Permit prime movers.',
      image: transportAssets[11],
      highlights: ['Trip-Based & Contract Hire', 'Flatbed & Heavy Haulage', 'National Permit Fleet'],
      enquirySubject: 'Goods Vehicle Hiring Services',
    },
  ] satisfies ServiceOffering[],
};

export const packersMoversPageData = {
  heading: 'Packers & Movers',
  subheading: 'Moving Made Easier. Your Belongings Matter.',
  intro:
    'Based on our actual relocation operations, Neyveli Sri Krishna Packers & Movers handles protective wrapping, systematic carton preparation, careful furniture handling, and enclosed container loading for household and office moves.',
  offerings: [
    {
      id: 'packing-materials',
      title: 'Packing Materials',
      description:
        'Protective foam wrap rolls, corrugated cardboard sheets, stretch-film rolls, and heavy-duty sealing tapes used to cushion and safeguard household furniture, electronics, and fragile items.',
      image: packersMoversAssets[0],
      highlights: ['Foam & Bubble Wrap Rolls', 'Corrugated Sheets & Cartons', 'Stretch Film & Heavy Tapes'],
      enquirySubject: 'Packing Materials & Wrapping',
    },
    {
      id: 'container-loading',
      title: 'Closed-Container Loading & Organized Stacking',
      description:
        'Packed household goods, cartons, and furniture are systematically stacked inside enclosed blue container vehicles to keep belongings sheltered from dust and weather.',
      image: packersMoversAssets[6],
      highlights: ['Weather-Sealed Containers', 'Organized Space Stacking', 'Coordinated Loading Team'],
      enquirySubject: 'Closed-Container Shifting',
    },
    {
      id: 'residential-appliance-shifting',
      title: 'Door-to-Door Residential & Two-Wheeler Shifting',
      description:
        'Complete doorstep shifting from apartments and independent homes, accommodating boxed essentials, large furniture, appliances, and wrapped two-wheelers in one organized load.',
      image: packersMoversAssets[10],
      highlights: ['Apartment & Home Pickup', 'Wrapped Two-Wheeler Transit', 'On-Site Supervision'],
      enquirySubject: 'Residential & Two-Wheeler Shifting',
    },
    {
      id: 'custom-relocation-plan',
      title: 'Custom Move Assessment & Quotation',
      description:
        'Share your pickup location, destination, floor access, and inventory list with our team so we can arrange the right container size, packing material, and crew for your move.',
      image: packersMoversAssets[2],
      highlights: ['Right-Sized Container Selection', 'Clear Pre-Move Planning', 'Direct WhatsApp Coordination'],
      enquirySubject: 'Custom Relocation Quote',
    },
  ] satisfies ServiceOffering[],
};
