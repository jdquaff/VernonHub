// Public calendars that feed the VernonHub calendar.
//
// type "ics"    — any iCalendar feed (LibCal, Google Calendar, Apptegy, …)
// type "myrec"  — a recreation department's public MyRec site; also writes
//   public/data/programs.json for the Programs view (see myrec.mjs)
// type "activenet" — an ActiveNet registration catalog (kept from EllingtonHub, unused here)
//
// group: which filter chip the events appear under in the app
//   library | schools | meetings | town | recreation | community
// classify: optional [pattern, group] pairs checked against each event title;
//   the first match wins, otherwise the source's group is used.
// excludeTitles: events whose title matches any pattern are left out.
// linkLabel: text for the event's "more information" button.
//
// The Town and Vernon Public Schools websites both run on Apptegy, which
// publishes each calendar as iCal at
//   https://thrillshare-cmsv2.services.thrillshare.com/api/v4/o/<org>/cms/events/generate_ical?section_ids=<section>
// (org 26255 = Town of Vernon, 26254 = Vernon Public Schools). The feed only
// lists upcoming events.
//
// Northeast School (section 474654) publishes no events yet; it's listed so
// its events appear once it does.
//
// To add a calendar, append an entry here and run `npm run fetch:events`.

const APPTEGY = (org, section) =>
  `https://thrillshare-cmsv2.services.thrillshare.com/api/v4/o/${org}/cms/events/generate_ical?filter_ids&section_ids=${section}`;

const MEETING = /\b(meeting|hearing|commission|committee|board|council|agency|authority|referendum|trustees|wpca)\b/i;

// School calendars carry in-school schedule entries that aren't events for
// the public: A/B day rotations, field trips, and room-by-room club and lab
// sessions. PTO meetings stay, even when they name a room.
const IN_SCHOOL = [
  /^\w+-?\s*[AB] (advisory )?day\s*$/i,
  /\bfield trip\b/i,
  /^(?!.*\bPTO\b).*(\brm\.?\s*\d|\broom\s*\d|\bmath lab\b|\bnews crew\b|\bstudent council\b|\blego league\b|\bclub\b)/i,
];

const school = (id, name, section, slug) => ({
  id,
  name,
  group: 'schools',
  type: 'ics',
  url: APPTEGY(26254, section),
  link: `https://www.vernonpublicschools.org/o/${slug}/events`,
  excludeTitles: IN_SCHOOL,
});

export const SOURCES = [
  {
    id: 'rpl',
    name: 'Rockville Public Library',
    group: 'library',
    type: 'ics',
    url: 'https://rockvillepubliclibrary.libcal.com/ical_subscribe.php?src=p&cid=21216',
    link: 'https://rockvillepubliclibrary.libcal.com/calendar?cid=21216',
    defaultLocation: 'Rockville Public Library, 52 Union St',
  },
  {
    // The Town calendar on vernon-ct.gov: Town Council, boards and commissions,
    // and community events the Town posts (Winterfest, concerts, …).
    id: 'town',
    name: 'Town of Vernon',
    group: 'town',
    type: 'ics',
    // Section 443060 is the Town's Events calendar. An empty section_ids=
    // returns an empty calendar, so always name the section.
    url: APPTEGY(26255, 443060),
    link: 'https://www.vernon-ct.gov/events',
    linkLabel: 'Town calendar',
    classify: [[MEETING, 'meetings']],
  },
  {
    // Vernon Parks & Recreation programs (registration catalog).
    id: 'rec',
    name: 'Parks & Recreation',
    group: 'recreation',
    type: 'myrec',
    site: 'vernonct',
    link: 'https://vernonct.myrec.com/info/activities/default.aspx',
    linkLabel: 'Details & registration',
  },
  school('rhs', 'Rockville High School', 474655, 'rhs'),
  school('vcms', 'Vernon Center Middle School', 474657, 'vcms'),
  school('crs', 'Center Road School', 474651, 'crs'),
  school('lss', 'Lake Street School', 474652, 'lss'),
  school('mss', 'Maple Street School', 474653, 'mss'),
  school('nes', 'Northeast School', 474654, 'ns'),
  school('srs', 'Skinner Road School', 474656, 'srs'),
];
