import boardImage from '@assets/SKT board.jpeg';
import officeImage from '@assets/SKT office.jpeg';
import navBarLogo from '@assets/Nav_Bar_logo.png';
import sktLogo from '@assets/SKT_logo.png';
import introVideo from '@assets/SKT_Intro.mp4';

import travels1 from '@assets/Travels/1.jpeg';
import travels3 from '@assets/Travels/3.jpeg';
import travels4 from '@assets/Travels/4.jpeg';
import travels5 from '@assets/Travels/5.jpeg';
import travels6 from '@assets/Travels/6.jpeg';
import travels7 from '@assets/Travels/7.jpeg';

import transport2 from '@assets/Transport/2.jpeg';
import transport3 from '@assets/Transport/3.jpeg';
import transport4 from '@assets/Transport/4.jpeg';
import transport5 from '@assets/Transport/5.jpeg';
import transport6 from '@assets/Transport/6.jpeg';
import transport7 from '@assets/Transport/7.jpeg';
import transport8 from '@assets/Transport/8.jpeg';
import transport9 from '@assets/Transport/9.jpeg';
import transport10 from '@assets/Transport/10.jpeg';
import transport11 from '@assets/Transport/11.jpeg';
import transport12 from '@assets/Transport/12.jpeg';
import transport13 from '@assets/Transport/13.jpeg';
import transport14 from '@assets/Transport/14.jpeg';
import transportFleet from '@assets/Transport/WhatsApp Image 2026-12-05 at 10.49.59 PM.jpeg';

import packAddOn from '@assets/Pck_&_Mov/Add on .jpeg';
import pack2 from '@assets/Pck_&_Mov/2.jpeg';
import pack3 from '@assets/Pck_&_Mov/3.jpeg';
import pack4 from '@assets/Pck_&_Mov/4.jpeg';
import pack5 from '@assets/Pck_&_Mov/5.jpeg';
import pack6 from '@assets/Pck_&_Mov/6.jpeg';
import pack7 from '@assets/Pck_&_Mov/7.jpeg';
import pack8 from '@assets/Pck_&_Mov/8.jpeg';
import pack9 from '@assets/Pck_&_Mov/9.jpeg';
import pack10 from '@assets/Pck_&_Mov/10.jpeg';
import pack11 from '@assets/Pck_&_Mov/11.jpeg';
import pack12 from '@assets/Pck_&_Mov/12.jpeg';
import pack13 from '@assets/Pck_&_Mov/13.jpeg';
import packMaterial from '@assets/Pck_&_Mov/Meterial.jpeg';

import prop1 from '@assets/PROP/1.jpeg';
import prop2 from '@assets/PROP/2.jpeg';
import prop3 from '@assets/PROP/3.jpeg';
import prop4 from '@assets/PROP/4.jpeg';
import prop5 from '@assets/PROP/5.jpeg';

import type { GalleryAsset } from '@/types/service.types';

export const brandAssets = {
  introVideo,
  sktLogo,
  navBarLogo,
  boardImage,
} as const;

export const travelsAssets: GalleryAsset[] = [
  {
    id: 'travels-sedan-fleet',
    src: travels3,
    alt: 'Lineup of white AC tourist sedans including Maruti Dzire and Toyota Etios for SKT Travels Neyveli',
    title: 'Tourist Sedan Fleet',
    caption: 'Well-maintained AC / Non-AC sedans ready for outstation & one-way drop trips.',
    category: 'Sedans & Cabs',
  },
  {
    id: 'travels-innova',
    src: travels4,
    alt: 'Silver Toyota Innova tourist MPV with roof luggage carrier from Sri Krishna Travels Neyveli',
    title: 'Toyota Innova MPV',
    caption: 'Spacious family & corporate tourist travel with luggage carrier.',
    category: 'MPV & Family Travel',
  },
  {
    id: 'travels-urbania',
    src: travels5,
    alt: 'White Force Urbania luxury tourist traveller van from SKT Travels Neyveli',
    title: 'Force Urbania Traveller',
    caption: 'Premium group travel van with comfortable seating and curtains.',
    category: 'Group Travel',
  },
  {
    id: 'travels-office-cab',
    src: travels1,
    alt: 'White tourist cab parked in front of Neyveli Sri Krishna Travels office',
    title: 'Neyveli Office Dispatch',
    caption: 'Direct dispatch from our Neyveli office opposite NLC Arch Gate.',
    category: 'Local & Outstation',
  },
  {
    id: 'travels-tourist-coaches',
    src: travels6,
    alt: 'Lineup of tourist coach buses for group and tour travel from SKT Travels Neyveli',
    title: 'Tourist Coaches & Group Buses',
    caption: 'Colourful tourist coaches available for tours, weddings, and large group outings.',
    category: 'Coaches & Buses',
  },
  {
    id: 'travels-tempo-traveller',
    src: travels7,
    alt: 'White and blue Force Tempo Traveller van with curtained passenger windows from Neyveli SKT Travels',
    title: 'Force Tempo Traveller Van',
    caption: 'Comfortable Force Tempo Traveller van ideal for family trips and pilgrimage groups.',
    category: 'Group Travel',
  },
];

export const transportAssets: GalleryAsset[] = [
  {
    id: 'transport-container-heavy',
    src: transport8,
    alt: 'Large heavy-duty closed container goods carrier truck from SKT Transports Neyveli',
    title: 'Heavy Closed Container Truck',
    caption: 'Weather-protected closed container body for secure commercial & industrial freight.',
    category: 'Container Vehicles',
  },
  {
    id: 'transport-container-highway',
    src: transport9,
    alt: 'Long-chassis closed container truck on highway',
    title: 'Long-Haul Container Carrier',
    caption: 'Multi-axle National Permit container transport for long-distance loads.',
    category: 'Container Vehicles',
  },
  {
    id: 'transport-auto-container',
    src: transport14,
    alt: 'High-capacity closed cargo and automotive container carrier trailer',
    title: 'High-Volume Container Trailer',
    caption: 'Extra-long container trailer suitable for bulk commercial & industrial consignments.',
    category: 'Container Vehicles',
  },
  {
    id: 'transport-fleet-lineup',
    src: transport2,
    alt: 'Lineup of SK Packers container trucks, Ashok Leyland, and Eicher cargo vehicles',
    title: 'Mixed Cargo Fleet Lineup',
    caption: 'Container and open-body goods vehicles ready for immediate deployment.',
    category: 'Fleet Availability',
  },
  {
    id: 'transport-open-eicher',
    src: transport3,
    alt: 'Open-body Eicher E2 goods trucks parked side by side',
    title: 'Eicher Open-Body Trucks',
    caption: 'Versatile medium-duty open trucks for regional and inter-state goods delivery.',
    category: 'Open Vehicles',
  },
  {
    id: 'transport-open-tata',
    src: transport4,
    alt: 'Row of open-body Tata and Eicher goods carriers',
    title: 'Open Goods Carrier Lineup',
    caption: 'Multiple open-body truck capacities available on hire.',
    category: 'Open Vehicles',
  },
  {
    id: 'transport-heavy-open',
    src: transport10,
    alt: 'Heavy multi-axle open-body lorry for bulk cargo',
    title: 'Heavy Multi-Axle Open Lorry',
    caption: 'High-payload open goods truck for heavy industrial & bulk material transport.',
    category: 'Open Vehicles',
  },
  {
    id: 'transport-tarpaulin-load',
    src: transport11,
    alt: 'Loaded multi-axle open truck secured with heavy tarpaulin cover',
    title: 'Tarpaulin-Secured Highway Load',
    caption: 'Open-body heavy goods vehicle secured for long-distance highway transit.',
    category: 'Open Vehicles',
  },
  {
    id: 'transport-pickup-open',
    src: transport5,
    alt: 'Mahindra Bolero Pik-Up light commercial open goods vehicle',
    title: 'Bolero Open Pickup',
    caption: 'Agile light commercial vehicle for local and quick commercial deliveries.',
    category: 'Light Commercial',
  },
  {
    id: 'transport-pickup-combo',
    src: transport6,
    alt: 'Open tarpaulin pickup alongside closed cargo box pickup',
    title: 'Open & Closed LCV Options',
    caption: 'Both tarpaulin-covered open pickups and closed box cargo pickups available.',
    category: 'Light Commercial',
  },
  {
    id: 'transport-mini-fleet',
    src: transportFleet,
    alt: 'Fleet of mini goods trucks and SK container vehicle',
    title: 'Mini & Medium Goods Fleet',
    caption: 'Ashok Leyland Dost, Tata Ace, and closed container trucks ready for dispatch.',
    category: 'Fleet Availability',
  },
  {
    id: 'transport-skt-prime-mover',
    src: transport12,
    alt: 'SKT branded Tata National Permit prime mover tractor unit',
    title: 'SKT National Permit Prime Mover',
    caption: 'Heavy-duty SKT tractor unit for trailer and specialized haulage.',
    category: 'Heavy Haulage',
  },
  {
    id: 'transport-flatbed-1',
    src: transport7,
    alt: 'Multi-axle flatbed semi-trailer goods carrier',
    title: 'Multi-Axle Flatbed Trailer',
    caption: 'Low-bed / flatbed semi-trailer for machinery and oversized cargo.',
    category: 'Heavy Haulage',
  },
  {
    id: 'transport-flatbed-2',
    src: transport13,
    alt: 'White tractor-trailer flatbed carrier parked on highway',
    title: '40-Foot Flatbed Trailer',
    caption: 'Long flatbed trailer for industrial steel, equipment, and project cargo.',
    category: 'Heavy Haulage',
  },
];

export const packersMoversAssets: GalleryAsset[] = [
  {
    id: 'pack-materials-supply',
    src: packMaterial,
    alt: 'Protective foam wrap rolls, corrugated cardboard sheets, stretch film rolls, and sealing tapes for SKT Packers and Movers Neyveli',
    title: 'Quality Packing Materials',
    caption: 'Foam sheets, corrugated rolls, stretch film, and heavy-duty tapes for safe packing.',
    category: 'Packing Materials',
  },
  {
    id: 'pack-skt-packers-movers',
    src: packAddOn,
    alt: 'Neyveli SKT Packers and Movers team and transport vehicles in Neyveli',
    title: 'Packers and Movers',
  },
  {
    id: 'pack-labeled-cartons',
    src: pack2,
    alt: 'Numbered moving cartons and foam-wrapped items staged with protective wrap roll',
    title: 'Labeled Cartons & Foam Protection',
    caption: 'Systematic carton numbering and protective foam roll wrapping at pickup.',
    category: 'Protective Packing',
  },
  {
    id: 'pack-indoor-wrapping',
    src: pack8,
    alt: 'Team wrapping household appliance indoors with stretch film',
    title: 'In-Home Appliance Wrapping',
    caption: 'On-site protective wrapping of home appliances prior to shifting.',
    category: 'Protective Packing',
  },
  {
    id: 'pack-appliance-front-label',
    src: pack11,
    alt: 'Wrapped refrigerator/appliance with orientation marking inside home',
    title: 'Orientation-Marked Appliance Care',
    caption: 'Appliances wrapped securely and marked for upright, careful handling.',
    category: 'Protective Packing',
  },
  {
    id: 'pack-team-loading-furniture',
    src: pack6,
    alt: 'Packers team lifting and placing wrapped furniture into blue closed container',
    title: 'Coordinated Team Handling',
    caption: 'Dedicated crew carefully lifting and positioning large household items.',
    category: 'Container Loading',
  },
  {
    id: 'pack-container-stacking',
    src: pack4,
    alt: 'Wrapped appliances and boxed household goods stacked cleanly inside closed container',
    title: 'Organized Container Stacking',
    caption: 'Space-optimized stacking inside weather-sealed closed container vehicles.',
    category: 'Container Loading',
  },
  {
    id: 'pack-carton-loading',
    src: pack12,
    alt: 'Workers neatly stacking uniform labeled cartons inside container truck',
    title: 'Systematic Carton Loading',
    caption: 'Uniform carton alignment inside closed containers for transit stability.',
    category: 'Container Loading',
  },
  {
    id: 'pack-bike-and-boxes',
    src: pack9,
    alt: 'Moving crew loading household boxes alongside wrapped two-wheeler inside container',
    title: 'Household & Two-Wheeler Shifting',
    caption: 'Combined household boxes and wrapped two-wheeler transport in closed containers.',
    category: 'Vehicle & Home Shifting',
  },
  {
    id: 'pack-office-chairs',
    src: pack7,
    alt: 'Team arranging wrapped cabinets and chairs inside container truck',
    title: 'Furniture & Chair Placement',
    caption: 'Organized placement of household and office furniture during loading.',
    category: 'Container Loading',
  },
  {
    id: 'pack-residential-shift',
    src: pack13,
    alt: 'Residential shifting team loading items from house into blue container truck',
    title: 'Door-to-Door Residential Shifting',
    caption: 'Direct doorstep loading from residential homes into closed container trucks.',
    category: 'Doorstep Relocation',
  },
  {
    id: 'pack-supervision',
    src: pack10,
    alt: 'Proprietor S. Krishnamoorthy overseeing container loading on site',
    title: 'On-Site Supervision',
    caption: 'Supervised loading to keep household belongings organized and accounted for.',
    category: 'Doorstep Relocation',
  },
  {
    id: 'pack-racks-appliances',
    src: pack3,
    alt: 'Loaded household goods, AC carton, and racks inside blue container vehicle',
    title: 'Full Container Household Load',
    caption: 'Secure enclosed container transit protecting goods from dust and weather.',
    category: 'Container Loading',
  },
  {
    id: 'pack-large-item-handling',
    src: pack5,
    alt: 'Moving team carefully guiding wrapped sofa or cabinet into container',
    title: 'Heavy Furniture Handling',
    caption: 'Team coordination for bulky wrapped items without scraping edges.',
    category: 'Container Loading',
  },
];

export const proprietorAssets = {
  proprietorOffice: {
    id: 'prop-skt-office',
    src: officeImage,
    alt: 'S. Krishnamoorthy at the Neyveli Sri Krishna Travels office desk, Vadakuthu, Neyveli',
    title: 'Neyveli SKT Office',
    caption: 'Proprietor S. Krishnamoorthy at the Neyveli Sri Krishna Travels office.',
  },
  proprietorPortrait: {
    id: 'prop-krishnamoorthy-portrait',
    src: prop1,
    alt: 'S. Krishnamoorthy, Proprietor of Sri Krishna Travels, with association certificates and awards',
    title: 'S. Krishnamoorthy',
    caption: 'Proprietor – Sri Krishna Travels, with Bharath Lorry Owners & Agents Welfare Association Life Membership Certificate.',
  },
  proprietorStageTrophy: {
    id: 'prop-stage-trophy',
    src: prop5,
    alt: 'S. Krishnamoorthy on stage holding IPAMTOA Champions Trophy 2026',
    title: 'Association Event Participation',
    caption: 'S. Krishnamoorthy at the Indian Packers and Movers Transport Owners Association event.',
  },
  associationPhotos: [
    {
      id: 'assoc-sathya-arangam',
      src: prop2,
      alt: 'Association members group photograph outside Sathya Arangam',
      title: 'Association Members Gathering',
      caption: 'Members photographed together outside Sathya Arangam.',
    },
    {
      id: 'assoc-stage-members',
      src: prop3,
      alt: 'Association members standing on stage in front of Indian Packers and Movers Transport Owners Association banner',
      title: 'Association Stage Representation',
      caption: 'Association members gathered on stage during the transport owners convention.',
    },
    {
      id: 'assoc-seated-colleague',
      src: prop4,
      alt: 'S. Krishnamoorthy seated alongside an association member in front of association board backdrop',
      title: 'Member Fellowship',
      caption: 'Proprietor S. Krishnamoorthy seated with an association member at the state meet.',
    },
  ] satisfies GalleryAsset[],
};
