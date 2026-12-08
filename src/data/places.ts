// Trails, parks and nature spots in Vernon.
// Sources (December 2026): the Town of Vernon's Attractions, Hockanum River
// Linear Park Trail and Rails to Trails pages, and OpenStreetMap. Trail
// lengths are the Town's. Coordinates were looked up once in OpenStreetMap
// (Nominatim) in December 2026: the trailhead or parking address where there
// is one, otherwise the place itself. They're used for "Sort by distance" on
// the device; the app never geocodes at runtime.

export type Place = {
  id: string;
  name: string;
  group: 'trail' | 'park' | 'nature';
  summary: string;
  /** Short facts shown as chips, e.g. "1.1 mi loop", "Dogs on leash" */
  facts: string[];
  /** Where to send map directions: a street address or "lat,lon" */
  directions: string;
  /** Trailhead, parking or the place itself, for distance sorting */
  lat: number;
  lon: number;
  /** Parking hint shown under the summary */
  parking?: string;
  web?: string;
  map?: string;
};

export const PLACE_GROUPS: { id: Place['group']; title: string; blurb: string }[] = [
  { id: 'trail', title: 'Trails', blurb: 'The Hockanum River Linear Park and the rail trails that cross town.' },
  { id: 'park', title: 'Parks', blurb: 'Town parks, from Henry Park on Fox Hill to the riverside parks in Rockville.' },
  { id: 'nature', title: 'Nature & farms', blurb: 'Preserves, wildlife land and working farms in the south of town.' },
];

const T = 'https://www.vernon-ct.gov';

export const PLACES: Place[] = [
  {
    id: 'dart-hill',
    name: 'Hockanum River Trail at Dart Hill',
    group: 'trail',
    summary:
      'A flat, connected trail along the Hockanum River with a boardwalk at Pleasantview Marsh and a volunteer-built suspended bridge at Windsorville Road. It continues north into Ellington.',
    facts: ['2.8 mi', 'Easy', 'Stone dust', 'River fishing'],
    directions: '680 Dart Hill Rd, Vernon, CT',
    lat: 41.849,
    lon: -72.49403,
    parking: 'Dart Hill Park South (680 Dart Hill Rd), Dart Hill Park North (775 Dart Hill Rd), 33 Pleasantview Dr, or 100 Windsorville Rd',
    web: `${T}/page/hockanum-river-linear-park-trail`,
  },
  {
    id: 'hop-river',
    name: 'Hop River Trail',
    group: 'trail',
    summary:
      'A multi-use rail trail on the old Hartford, Providence & Fishkill Railroad, from the Manchester line to the Bolton line. Beyond Bolton it runs on to Willimantic as a state trail.',
    facts: ['5.1 mi in Vernon', 'Rail trail', 'Walk, bike, run'],
    directions: '41.82401,-72.47031',
    lat: 41.82401,
    lon: -72.47031,
    parking: 'Crosses Warren Ave in Dobsonville, where the Rockville Spur branches off',
    web: `${T}/page/rails-to-trails`,
  },
  {
    id: 'rockville-spur',
    name: 'Rockville Spur',
    group: 'trail',
    summary: 'A rail trail that splits from the Hop River Trail at Warren Avenue and heads north into the center of Rockville, crossing the Tankerhoosen River on a footbridge.',
    facts: ['4.1 mi', 'Rail trail', 'Walk, bike, run'],
    directions: '41.82401,-72.47031',
    lat: 41.82401,
    lon: -72.47031,
    web: `${T}/page/rails-to-trails`,
  },
  {
    id: 'henry-park',
    name: 'Henry Park & Fox Hill Tower',
    group: 'park',
    summary:
      'The park on Fox Hill, left to the city by E. Stevens Henry. At the top is the 72-foot stone War Memorial Tower, finished in 1939. In December the park hosts the Town’s drive-through holiday light display.',
    facts: ['Memorial tower', 'Views', 'Holiday lights'],
    directions: 'Henry Park, Vernon, CT',
    lat: 41.86107,
    lon: -72.44476,
    web: `${T}/page/fox-hill-tower`,
  },
  {
    id: 'pitney-park',
    name: 'Gene Pitney Memorial Park',
    group: 'park',
    summary: 'A sitting park on Paper Mill Pond in Rockville, named for the singer who grew up here.',
    facts: ['Pond views', 'Benches'],
    directions: '19 Grove St, Vernon, CT',
    lat: 41.86598,
    lon: -72.44196,
    web: `${T}/page/gene-pitney-memorial-park`,
  },
  {
    id: 'saxony',
    name: 'Saxony Mill Park & Dog Park',
    group: 'park',
    summary: 'A sitting and fishing spot on the Hockanum River in Rockville, with the town dog park at the same site.',
    facts: ['Fishing', 'Dog park'],
    directions: '66 West St, Vernon, CT',
    lat: 41.86545,
    lon: -72.46527,
    web: `${T}/page/saxony-dog-park`,
  },
  {
    id: 'valley-falls',
    name: 'Valley Falls Park',
    group: 'nature',
    summary:
      'One of the most scenic places in Vernon: 196 acres with hiking, fishing, a Braille trail, picnic sites and winter activities. Owned by the Town and run by Parks & Recreation.',
    facts: ['196 acres', 'Braille trail', 'Fishing', 'Picnics'],
    directions: 'Valley Falls Park, Vernon, CT',
    lat: 41.81531,
    lon: -72.44457,
    parking: 'On Valley Falls Road, across from Valley Falls Farm',
    web: `${T}/page/valley-falls-park`,
  },
  {
    id: 'belding',
    name: 'Belding Wildlife Management Area',
    group: 'nature',
    summary: 'State wildlife land in the south of town, managed by the Connecticut Department of Energy and Environmental Protection.',
    facts: ['State land', 'Wildlife'],
    directions: 'Belding Wildlife Management Area, Vernon, CT',
    lat: 41.8379,
    lon: -72.43879,
    web: 'https://portal.ct.gov/deep/wildlife/wildlife-mangement-areas/belding-wildlife-management-area',
  },
  {
    id: 'strong-farm',
    name: 'Strong Family Farm',
    group: 'nature',
    summary: 'A historic family farm on West Street. Check its website for visiting days and events.',
    facts: ['Historic farm', 'Events'],
    directions: '274 West St, Vernon, CT',
    lat: 41.84104,
    lon: -72.4653,
    web: 'https://www.strongfamilyfarm.org/',
  },
];

export function directionsUrl(place: Pick<Place, 'directions'>): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.directions)}`;
}

/** The same "spot of the day" for everyone, changing at local midnight. */
export function placeOfTheDay(date = new Date()): Place {
  const outdoor = PLACES;
  const dayNumber = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 864e5);
  return outdoor[dayNumber % outdoor.length];
}
