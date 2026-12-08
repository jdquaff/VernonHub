// Links into the Town of Vernon website (vernon-ct.gov), taken from the site's
// own sitemap in December 2026.
const T = 'https://www.vernon-ct.gov';
const VPS = 'https://www.vernonpublicschools.org';

export type LinkItem = { title: string; href: string; detail?: string; icon?: string };

export const ONLINE_SERVICES: LinkItem[] = [
  { title: 'Pay taxes & sewer bills', detail: 'Collector of Revenue', href: `${T}/page/tax-and-sewer-payments`, icon: 'landmark' },
  { title: 'Property cards, maps & building records', detail: 'GIS and property information', href: `${T}/page/property-cards-gis-information-and-building-records`, icon: 'map' },
  { title: 'Town Clerk', detail: 'Land records, licenses, vital records, elections', href: `${T}/page/town-clerk`, icon: 'contacts' },
  { title: 'Building permits', detail: 'Building Department', href: `${T}/page/building-department-copy`, icon: 'home' },
  { title: 'Trash, recycling & bulky waste', href: `${T}/page/refuse-recycling`, icon: 'list' },
  // Stand-in for in-app issue reporting, which would need someone at Town Hall to receive requests.
  { title: 'Submit a request', detail: 'Potholes, service requests and questions', href: `${T}/page/submit-a-request`, icon: 'alert' },
  { title: 'ALERT Vernon', detail: 'Sign up for emergency alerts', href: `${T}/page/alert-vernon`, icon: 'alert' },
  { title: 'Department directory', href: `${T}/o/tov/page/department-directory`, icon: 'phone' },
];

/** The Town's own social media accounts. Plain links: no embeds or third-party scripts. */
export const SOCIAL: LinkItem[] = [
  { title: 'Facebook', detail: 'Town of Vernon CT', href: 'https://www.facebook.com/TownofVernonCT', icon: 'facebook' },
  { title: 'Instagram', detail: '@town_of_vernon', href: 'https://www.instagram.com/town_of_vernon/', icon: 'instagram' },
  { title: 'X (Twitter)', detail: '@TownVernon', href: 'https://x.com/TownVernon', icon: 'x-social' },
  { title: 'YouTube', detail: '@townofvernonconnecticut', href: 'https://www.youtube.com/@townofvernonconnecticut', icon: 'globe' },
];

export const JOBS: LinkItem[] = [
  { title: 'Town of Vernon jobs', detail: 'Human Resources', href: `${T}/page/human-resources`, icon: 'landmark' },
  { title: 'Join the Vernon Police Department', href: `${T}/page/join-the-vernon-police-department`, icon: 'landmark' },
];

/** Every post in the Town's news section (the app shows the latest few). */
export const TOWN_NEWS: LinkItem = { title: 'All town news', href: `${T}/news` };

export const BOARDS: LinkItem[] = [
  { title: 'Town Council', href: `${T}/page/town-council` },
  { title: 'Boards, commissions, agendas & minutes', href: `${T}/page/boards-commissions` },
  { title: 'Board of Education meeting calendar', href: `${VPS}/page/board-of-education-calendar` },
];

export const TOWN_INFO: LinkItem[] = [
  { title: 'Annual town budget', href: `${T}/page/annual-town-budget` },
  { title: 'Town Hall hours', href: `${T}/page/town-hall-hours` },
  { title: 'Snow storm information', href: `${T}/page/snow-storm-information` },
  { title: 'Bids & proposals', href: `${T}/page/bids-and-rfps` },
  { title: 'Talcottville Historic District', href: `${T}/page/talcottville-historic-district` },
];

export const SCHOOL_LINKS: LinkItem[] = [
  { title: 'Vernon Public Schools', detail: 'District website', href: `${VPS}/`, icon: 'school' },
  { title: 'District calendar', href: `${VPS}/page/district-calendar`, icon: 'calendar' },
  { title: 'School hours', href: `${VPS}/page/school-hours`, icon: 'list' },
  { title: 'Board of Education meeting calendar', href: `${VPS}/page/board-of-education-calendar`, icon: 'landmark' },
];
