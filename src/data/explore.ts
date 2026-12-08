// "Vernon Passport": landmarks you can check in at, people from local history,
// and a short quiz. Facts come from the Town of Vernon's pages on the
// Talcottville Historic District (the 1988 National Register nomination by the
// Vernon Historical Society), Fox Hill Tower, the New England Civil War Museum
// and the Hockanum River Linear Park, and from Wikipedia's Vernon and Rockville
// articles (December 2026). Coordinates are from OpenStreetMap.

export type Landmark = {
  id: string;
  name: string;
  kind: 'history' | 'outdoors';
  lat: number;
  lon: number;
  /** Check-in radius in meters */
  radius: number;
  blurb: string;
  address?: string;
};

const T = 'https://www.vernon-ct.gov';

export const LANDMARKS: Landmark[] = [
  {
    id: 'town-hall',
    name: 'Town Hall & Memorial Hall',
    kind: 'history',
    lat: 41.86765,
    lon: -72.44866,
    radius: 200,
    address: '14 Park Place',
    blurb:
      'Town Hall shares the building with Memorial Hall, whose second floor holds the New England Civil War Museum: the only surviving Grand Army of the Republic hall in Connecticut. Civil War veterans of Burpee Post #71 met there from 1890 to 1934.',
  },
  {
    id: 'library',
    name: 'Rockville Public Library',
    kind: 'history',
    lat: 41.86731,
    lon: -72.45159,
    radius: 200,
    address: '52 Union St',
    blurb: 'Vernon’s public library, on Union Street in the center of Rockville.',
  },
  {
    id: 'fox-hill',
    name: 'Fox Hill Tower',
    kind: 'history',
    lat: 41.86107,
    lon: -72.44476,
    radius: 300,
    blurb:
      'A 72-foot granite tower honoring Vernon and Rockville veterans of all wars, built by the WPA from 1937 to 1939 and modeled on a Romanesque tower near Poitiers, France. Long before, the Podunk people used Fox Hill as a lookout.',
  },
  {
    id: 'pitney-park',
    name: 'Gene Pitney Memorial Park',
    kind: 'outdoors',
    lat: 41.86598,
    lon: -72.44196,
    radius: 200,
    address: '19 Grove St',
    blurb: 'A riverside sitting park on Paper Mill Pond, named for Rockville’s Rock and Roll Hall of Famer.',
  },
  {
    id: 'saxony',
    name: 'Saxony Mill Park',
    kind: 'outdoors',
    lat: 41.86545,
    lon: -72.46527,
    radius: 200,
    address: '66 West St',
    blurb: 'A fishing spot on the Hockanum River, named for one of the woolen mills that made Rockville a mill city.',
  },
  {
    id: 'talcottville',
    name: 'Talcottville',
    kind: 'history',
    lat: 41.81871,
    lon: -72.50064,
    radius: 500,
    blurb:
      'A rare, well-preserved 19th-century mill village. The Talcott family owned the whole village — mill, houses and public buildings — for nearly a century. Listed on the National Register of Historic Places in 1989.',
  },
  {
    id: 'dart-hill',
    name: 'Dart Hill Park South',
    kind: 'outdoors',
    lat: 41.849,
    lon: -72.49403,
    radius: 300,
    address: '680 Dart Hill Rd',
    blurb: 'A 17-acre park midway along the Hockanum River trail, with a playscape, exercise stations and picnic areas.',
  },
  {
    id: 'valley-falls',
    name: 'Valley Falls Park',
    kind: 'outdoors',
    lat: 41.81531,
    lon: -72.44457,
    radius: 500,
    blurb: '196 acres of trails, fishing and picnic spots, including a Braille trail. One of the most scenic places in Vernon.',
  },
];

export type Figure = { name: string; years?: string; story: string; link?: string };

export const FIGURES: Figure[] = [
  {
    name: 'John Warburton',
    story:
      'An English immigrant mechanic who in 1802 built a dam and mill on the Tankerhoosen River, in what was then North Bolton, and started the first successful cotton-spinning factory in Connecticut. His mill grew into the village of Talcottville.',
    link: `${T}/page/talcottville-historic-district`,
  },
  {
    name: 'Peter Dobson',
    story:
      'Another English immigrant, who joined Warburton in 1809 and then built his own mill upstream on the Tankerhoosen. In 1811 he and Vernon farmer Delano Abbott began making satinet, a cheap cotton-and-wool cloth, the first made in Connecticut. Dobsonville carries his name.',
    link: `${T}/page/talcottville-historic-district`,
  },
  {
    name: 'Horace and Charles Talcott',
    story:
      'Brothers who worked in Nathaniel Kellogg’s mill at Kelloggville. After Kellogg died in 1854 they ran it, bought it in 1856 and renamed the village Talcottville, building houses for workers and matching Italianate mansions for themselves on the hill across from the mill.',
    link: `${T}/page/talcottville-historic-district`,
  },
  {
    name: 'Francis McLean',
    story:
      'Built the Rock Mill in 1821 with George and Allyn Kellogg and Ralph Talcott: the first textile mill in what became Rockville. By 1823 it was turning out blue satinet.',
  },
  {
    name: 'Charles Ethan Porter',
    years: '1847–1923',
    story:
      'A painter raised in Rockville. For several years he used the surviving bottom story of an old wooden observation tower on Fox Hill as his studio, on the spot where the War Memorial Tower stands today.',
    link: `${T}/page/fox-hill-tower`,
  },
  {
    name: 'E. Stevens Henry',
    story:
      'Left Fox Hill and the land around it to the City of Rockville. It became Henry Park, and after World War I the town chose its summit for the War Memorial Tower.',
    link: `${T}/page/fox-hill-tower`,
  },
  {
    name: 'Gene Pitney',
    years: '1940–2006',
    story:
      'The singer and songwriter grew up in Rockville and went on to the Rock and Roll Hall of Fame. A park on Paper Mill Pond in Rockville is named for him.',
    link: `${T}/page/gene-pitney-memorial-park`,
  },
];

export type Question = { q: string; options: string[]; answer: number; why: string };

export const QUIZ: Question[] = [
  {
    q: 'Vernon became a town in 1808. Which town was it part of before?',
    options: ['Tolland', 'Ellington', 'Bolton', 'Manchester'],
    answer: 2,
    why: 'Vernon split from Bolton in October 1808. Before that, the area was known as North Bolton.',
  },
  {
    q: 'Where does the name Vernon come from?',
    options: ['A Revolutionary War general', 'George Washington’s Mount Vernon', 'An English county', 'The first minister’s family'],
    answer: 1,
    why: 'The town was named after Mount Vernon, George Washington’s estate.',
  },
  {
    q: 'What was Talcottville called before the Talcott brothers renamed it in 1856?',
    options: ['Dobsonville', 'Kelloggville', 'Warburton', 'North Bolton Mills'],
    answer: 1,
    why: 'Nathaniel Kellogg ran the mill from 1835 to 1854, and the village was known as Kelloggville.',
  },
  {
    q: 'Rockville got its name at an 1837 public meeting. Where did it come from?',
    options: ['A local saying, “going to the Rock”', 'The Rockefeller family', 'Rock music', 'A quarry on Fox Hill'],
    answer: 0,
    why: 'At the meeting Simon Chapman suggested “Rockville”, from the local phrase “going to the Rock”.',
  },
  {
    q: 'Who built the War Memorial Tower on Fox Hill?',
    options: ['The Civilian Conservation Corps', 'The Talcott family', 'The Works Progress Administration (WPA)', 'The U.S. Army'],
    answer: 2,
    why: 'The WPA built it from 1937 to 1939, and it was dedicated on August 5, 1939.',
  },
  {
    q: 'In what year did the City of Rockville merge with the Town of Vernon?',
    options: ['1889', '1937', '1965', '1989'],
    answer: 2,
    why: 'Rockville became a city in 1889 and was consolidated with the town in January 1965.',
  },
  {
    q: 'The New England Civil War Museum in Memorial Hall is the only surviving what in Connecticut?',
    options: ['Union Army hospital', 'Grand Army of the Republic (GAR) hall', 'Civil War armory', 'Underground Railroad station'],
    answer: 1,
    why: 'It is the only surviving GAR hall in Connecticut, and one of the longest continuously used in the country.',
  },
  {
    q: 'About how many people lived in Vernon at the 2020 census?',
    options: ['18,000', '24,500', '30,200', '41,000'],
    answer: 2,
    why: 'The 2020 census counted 30,215 residents.',
  },
];

export const BADGES: { id: string; name: string; desc: string; test: (stamps: Set<string>, quizBest: number) => boolean }[] = [
  { id: 'first', name: 'First Stamp', desc: 'Check in anywhere', test: (s) => s.size >= 1 },
  {
    id: 'downtown',
    name: 'Rockville Rambler',
    desc: 'Town Hall, the library and Fox Hill Tower',
    test: (s) => ['town-hall', 'library', 'fox-hill'].every((id) => s.has(id)),
  },
  {
    id: 'outdoors',
    name: 'Trail Tamer',
    desc: 'Check in at three outdoor spots',
    test: (s) => LANDMARKS.filter((l) => l.kind === 'outdoors' && s.has(l.id)).length >= 3,
  },
  { id: 'scholar', name: 'Town Historian', desc: 'Score 6+ on the history quiz', test: (_s, best) => best >= 6 },
  { id: 'all', name: 'Vernon Explorer', desc: 'Collect every stamp', test: (s) => LANDMARKS.every((l) => s.has(l.id)) },
];
