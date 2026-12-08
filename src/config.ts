// Town-level settings. Most of the app reads from here, so adapting it for
// another town starts with this file and the files in src/data/.
export const TOWN = {
  name: 'Vernon',
  state: 'Connecticut',
  appName: 'VernonHub',
  // The villages a resident can pick in Villages mode (About page). The app's
  // own wording then uses the village's name instead of the town's.
  villages: ['Rockville', 'Talcottville', 'Dobsonville'],
  // Town Hall, 14 Park Place, Rockville (used for weather and distances).
  // Approximate; check against a map before launch.
  lat: 41.8665,
  lon: -72.4495,
  timeZone: 'America/New_York',
  // National Weather Service grid for the coordinates above (office BOX = Boston/Norton).
  nwsGrid: 'BOX/29,71',
  townSite: 'https://www.vernon-ct.gov/',
  // Where residents can send corrections (a form, an email "mailto:" link or a
  // public issue tracker). Leave empty to hide the link on the About page.
  feedbackUrl: '',
} as const;
