// Phone numbers and addresses gathered December 2026 from the Town of Vernon's
// Department Directory (vernon-ct.gov), the Vernon Public Schools websites,
// Vernon Parks & Recreation and the Rockville Public Library. Coordinates are
// from OpenStreetMap (Nominatim), December 2026.

export type Contact = {
  name: string;
  detail?: string;
  phone?: string;
  email?: string;
  web?: string;
  address?: string;
  /** For buildings people visit (OpenStreetMap, December 2026) */
  lat?: number;
  lon?: number;
};

export type ContactGroup = {
  id: string;
  title: string;
  note?: string;
  contacts: Contact[];
};

// Town offices are at Town Hall, 14 Park Place, Rockville.
const TOWN_HALL = { address: '14 Park Place', lat: 41.86765, lon: -72.44866 };
const T = 'https://www.vernon-ct.gov';
const VPS = 'https://www.vernonpublicschools.org';

export const CONTACT_GROUPS: ContactGroup[] = [
  {
    id: 'emergency',
    title: 'Emergency',
    note: 'Police, fire or medical emergency: dial 911.',
    contacts: [
      { name: 'Emergency — police, fire, ambulance', phone: '911' },
      { name: 'Poison Control Center', phone: '800-222-1222' },
      {
        name: 'Vernon Police Department',
        detail: 'Routine police business',
        phone: '860-872-9126',
        address: '725 Hartford Turnpike',
        lat: 41.83959,
        lon: -72.46522,
        web: `${T}/page/police`,
      },
      { name: 'Fire Department & EMS', detail: 'Non-emergency', phone: '860-871-7468', web: `${T}/page/emergency-services` },
      { name: 'Eversource — report an outage', phone: '800-286-2000', web: 'https://www.eversource.com/' },
      { name: 'Call Before You Dig', phone: '811' },
    ],
  },
  {
    id: 'town',
    title: 'Town Hall',
    note: 'Most town offices are at Town Hall, 14 Park Place in Rockville. Main number 860-870-3599.',
    contacts: [
      { name: 'Town Hall — main number', phone: '860-870-3599', ...TOWN_HALL, web: `${T}/page/town-hall-hours` },
      { name: 'Mayor & Administration', phone: '860-870-3670', web: `${T}/page/mayor` },
      { name: 'Assessor', phone: '860-870-3625', web: `${T}/page/assessor` },
      { name: 'Building Department', phone: '860-870-3633', web: `${T}/page/building-department-copy` },
      { name: 'Collector of Revenue', detail: 'Taxes and sewer bills', phone: '860-870-3660', web: `${T}/page/collector-of-revenue` },
      { name: 'Town Clerk', phone: '860-870-3662', web: `${T}/page/town-clerk` },
      { name: 'Planning', phone: '860-870-3667', web: `${T}/page/planning-and-development` },
      { name: 'Engineering', phone: '860-870-3664', web: `${T}/page/engineering` },
      { name: 'Finance', phone: '860-870-3690', web: `${T}/page/finance` },
      { name: 'Economic Development', phone: '860-870-3637', web: `${T}/page/economic-development` },
      { name: 'Registrars of Voters', phone: '860-896-2376', web: `${T}/page/registrars-of-voters` },
      { name: 'Fire Marshal', phone: '860-870-3652', web: `${T}/page/fire-marshal` },
      { name: 'Emergency Management', phone: '860-870-3665' },
      { name: 'Social Services', phone: '860-870-3661', web: `${T}/page/social-services` },
      { name: 'Youth Services', phone: '860-870-3555', web: `${T}/page/youth-services` },
      { name: 'Public Works', phone: '860-870-3500', web: `${T}/page/public-works` },
      { name: 'Water Pollution Control (sewer)', phone: '860-870-3699', web: `${T}/page/water-pollution-control` },
      { name: 'Animal Control', phone: '860-870-3558', web: `${T}/page/animal-control` },
      { name: 'Cemetery Department', phone: '860-875-3158', web: `${T}/page/cemetery-department` },
      {
        name: 'Parks & Recreation',
        phone: '860-870-3520',
        email: 'parksandrec@vernon-ct.gov',
        address: '120 South St',
        lat: 41.85934,
        lon: -72.44427,
        web: 'https://vernonct.myrec.com/',
      },
      { name: 'Senior Center', phone: '860-870-3680', address: '135 Union St', lat: 41.8679, lon: -72.45895, web: `${T}/page/vernon-senior-center` },
      { name: 'Probate Court', phone: '860-872-0519', web: `${T}/page/judge-of-probate` },
      { name: 'Vernon Housing Authority', phone: '860-871-0886' },
      { name: 'North Central District Health Department', phone: '860-745-0383' },
    ],
  },
  {
    id: 'schools',
    title: 'Schools',
    contacts: [
      { name: 'Vernon Public Schools — Central Office', phone: '860-870-6000', address: '30 Park St', lat: 41.86876, lon: -72.44783, web: `${VPS}/` },
      { name: 'Rockville High School', phone: '860-870-6050', address: '70 Loveland Hill Rd', lat: 41.8568, lon: -72.47997, web: `${VPS}/o/rhs` },
      { name: 'Vernon Center Middle School', phone: '860-870-6070', address: '777 Hartford Turnpike', lat: 41.84533, lon: -72.46172, web: `${VPS}/o/vcms` },
      { name: 'Center Road School', phone: '860-870-6300', address: '20 Center Rd', lat: 41.83996, lon: -72.46633, web: `${VPS}/o/crs` },
      { name: 'Lake Street School', phone: '860-870-6085', address: '201 Lake St', lat: 41.81083, lon: -72.47075, web: `${VPS}/o/lss` },
      { name: 'Maple Street School', phone: '860-870-6175', address: '20 Maple St', lat: 41.86787, lon: -72.46213, web: `${VPS}/o/mss` },
      { name: 'Northeast School', phone: '860-870-6080', address: '69 East St', lat: 41.86176, lon: -72.43001, web: `${VPS}/o/ns` },
      { name: 'Skinner Road School', phone: '860-870-6180', address: '90 Skinner Rd', lat: 41.85594, lon: -72.4915, web: `${VPS}/o/srs` },
    ],
  },
  {
    id: 'community',
    title: 'Community',
    contacts: [
      { name: 'Rockville Public Library', phone: '860-875-5892', address: '52 Union St', lat: 41.86731, lon: -72.45159, web: 'https://www.rockvillepubliclibrary.org/' },
      {
        name: 'New England Civil War Museum',
        detail: 'Memorial Hall, second floor. Saturdays and Sundays 10–3, free',
        ...TOWN_HALL,
        web: `${T}/page/new-england-civil-war-museum`,
      },
      { name: 'Strong Family Farm', address: '274 West St', lat: 41.84104, lon: -72.4653, web: 'https://www.strongfamilyfarm.org/' },
      { name: 'Arts Center East', web: 'https://artscentereast.org/' },
    ],
  },
];
