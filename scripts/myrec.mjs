// Parks & Recreation programs from a department's public MyRec site
// (<name>.myrec.com). MyRec has no feed or API, so this reads the same pages a
// resident sees: the program list (grouped by category), then each program's
// page, whose table lists its activities (sections) with ages or grades, days,
// dates, times, place, fees and whether registration is open.

import { cleanText, get } from './fetch-util.mjs';

const text = (html = '') =>
  cleanText(html.replace(/<br\s*\/?>/gi, ' '), 2000)
    .replace(/\s+/g, ' ')
    .trim();

const DAY_NAMES = { Su: 'Sun', M: 'Mon', Tu: 'Tue', W: 'Wed', Th: 'Thu', F: 'Fri', Sa: 'Sat' };
/** "SuM" -> "Sun, Mon"; "TuTh" -> "Tue, Thu". */
export function daysLabel(code = '') {
  const parts = code.replace(/&nbsp;|\s/g, '').match(/Su|Sa|Tu|Th|M|W|F/g) ?? [];
  return parts.map((p) => DAY_NAMES[p]).join(', ');
}

/** Ages "3y - 5y" / "18y+" and grades "K - 2" / "3 - 5" to a label, and whether it's for kids. */
export function whoLabel(ages = '', grades = '') {
  const g = grades.replace(/N\/A/i, '').trim();
  if (g) return { label: `Grades ${g.replace(/\s*-\s*/, '–')}`, youth: true };
  const a = ages.replace(/N\/A/i, '').trim();
  if (!a) return { label: 'All ages', youth: true };
  const under = a.match(/^(\d+)y(?:\s*\d+m)?\s*and under$/i);
  if (under) return Number(under[1]) >= 98 ? { label: 'All ages', youth: true } : { label: `Up to age ${under[1]}`, youth: true };
  const range = a.match(/^(\d+)y(?:\s*\d+m)?\s*-\s*(\d+)y/);
  if (range) return { label: `Ages ${range[1]}–${range[2]}`, youth: Number(range[1]) < 18 };
  const plus = a.match(/^(\d+)y(?:\s*\d+m)?\s*(\+|and up|& up|or older)?$/i);
  if (plus) return { label: Number(plus[1]) >= 18 ? `Adults ${plus[1]}+` : `Ages ${plus[1]}+`, youth: Number(plus[1]) < 18 };
  return { label: a, youth: false };
}

const mdy = (s) => {
  const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  return m ? `${m[3]}-${m[1]}-${m[2]}` : null;
};
const to24 = (t) => {
  const m = t.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  return m ? [(Number(m[1]) % 12) + (m[3].toUpperCase() === 'PM' ? 12 : 0), Number(m[2])] : null;
};

/** Every program on the list page: { id, name, category }. */
export function parseProgramList(html) {
  const out = [];
  for (const block of html.split(/<div class="category">/).slice(1)) {
    const category = text(block.match(/<div class="category-name">([\s\S]*?)<\/div>/)?.[1]);
    for (const [, id, name] of block.matchAll(/program_details\.aspx\?ProgramID=(\d+)"[^>]*>([^<]+)</g)) {
      if (!out.some((p) => p.id === id)) out.push({ id, name: text(name), category });
    }
  }
  return out;
}

/** A program page: its description and one entry per activity row. */
export function parseProgramPage(html) {
  const description = text(html.match(/id="Content_lblDescription">([\s\S]*?)<\/span>\s*<\/div>/)?.[1] ?? '');
  const table = html.match(/<table[^>]*styled[\s\S]*?<\/table>/)?.[0] ?? '';
  const activities = [];
  for (const row of table.split(/<tr class="center nobord/).slice(1)) {
    const cell = (title) => row.match(new RegExp(`data-title="${title}">([\\s\\S]*?)</td>`))?.[1] ?? '';
    const when = cell('Date/Time');
    const dates = [...when.matchAll(/\d{2}\/\d{2}\/\d{4}/g)].map(([d]) => mdy(d));
    const times = [...when.matchAll(/\d{1,2}:\d{2}\s*[AP]M/gi)].map(([t]) => t);
    const closed = text(row.match(/lblNoRegistrationTitle[^>]*>([\s\S]*?)<\/span>/)?.[1] ?? '');
    activities.push({
      id: row.match(/aID=(\d+)/)?.[1] ?? row.match(/ActivityID=(\d+)/)?.[1] ?? null,
      name: text(cell('Activity').match(/<b>([\s\S]*?)<\/b>/)?.[1] ?? ''),
      ...whoLabel(text(cell('Ages')), text(cell('Grades'))),
      days: daysLabel(text(cell('Days'))),
      firstDate: dates[0] ?? null,
      lastDate: dates[1] ?? dates[0] ?? null,
      start: times[0] ? to24(times[0]) : null,
      end: times[1] ? to24(times[1]) : null,
      timeText: times.length === 2 ? `${times[0]} – ${times[1]}` : '',
      location: text(when.match(/facilities\/details\.aspx[^>]*>([\s\S]*?)<\/a>/)?.[1] ?? ''),
      fee: text(cell('Fees')) || null,
      closed, // e.g. "This Activity Full"; empty when registration is open
    });
  }
  return { description, activities };
}

export function myrecStatus(closed) {
  if (!closed) return { kind: 'open', label: 'Registration open' };
  if (/full/i.test(closed)) return { kind: 'full', label: 'Full' };
  if (/closed|ended|unavailable/i.test(closed)) return { kind: 'closed', label: 'Registration closed' };
  return { kind: 'info', label: closed.replace(/^this activity\s*/i, '') || 'See details' };
}

/**
 * Loads every current program. Returns { programs, events } in the shapes
 * fetch-events.mjs writes (programs.json and calendar events).
 */
export async function loadMyRec(src, { today, atLocal }) {
  const base = `https://${src.site}.myrec.com/info/activities/`;
  const list = parseProgramList(await (await get(`${base}default.aspx`, 'text/html')).text());
  const programs = [];
  const events = [];
  for (const p of list) {
    if ((src.excludeNames ?? []).some((re) => re.test(p.name))) continue;
    const url = `${base}program_details.aspx?ProgramID=${p.id}`;
    let page;
    try {
      page = parseProgramPage(await (await get(url, 'text/html')).text());
    } catch {
      continue;
    }
    const current = page.activities.filter((a) => !a.lastDate || a.lastDate >= today);
    if (!page.activities.length) {
      // Information-only programs (a light display, an after-school program
      // that registers elsewhere) have no sessions; list them without dates.
      programs.push({
        id: Number(p.id), name: p.name, category: p.category || null, season: null, ages: 'All ages', youth: false,
        location: '', schedule: '', fee: null, firstDate: null, lastDate: null,
        status: 'See details', statusKind: 'info', description: cleanText(page.description, 400), url,
      });
    }
    for (const a of current) {
      const status = myrecStatus(a.closed);
      const name = !a.name || a.name === p.name ? p.name : `${p.name}: ${a.name}`;
      programs.push({
        id: Number(a.id) || Number(p.id) * 1000 + programs.length,
        name,
        category: p.category || null,
        season: null,
        ages: a.label,
        youth: a.youth,
        location: a.location,
        schedule: [a.days, a.timeText].filter(Boolean).join(' · '),
        fee: a.fee,
        firstDate: a.firstDate,
        lastDate: a.lastDate,
        status: status.label,
        statusKind: status.kind,
        description: cleanText(page.description, 400),
        url: a.id ? `${url}#${a.id}` : url,
      });
    }

    // The calendar gets one entry per program and start date, so a program
    // with ten sections starting the same Saturday shows once.
    const byStart = new Map();
    for (const a of current) {
      if (!a.firstDate || a.firstDate < today) continue;
      byStart.set(a.firstDate, [...(byStart.get(a.firstDate) ?? []), a]);
    }
    for (const [first, acts] of byStart) {
      const one = acts.length === 1 ? acts[0] : null;
      const timed = one && one.start && one.end;
      const oneDay = acts.every((a) => a.lastDate === a.firstDate);
      events.push({
        id: `${src.id}:${p.id}:${first}`,
        title: p.name,
        start: timed ? atLocal(first, one.start) : first,
        end: timed ? atLocal(first, one.end) : first,
        allDay: !timed,
        location: [...new Set(acts.map((a) => a.location).filter(Boolean))].join('; '),
        description: [
          cleanText(page.description, 400),
          acts.length > 1 ? `${acts.length} sessions: ${acts.map((a) => a.name || a.label).join(', ')}` : '',
          one && [one.days, one.timeText].filter(Boolean).join(' · '),
          one && `For: ${one.label}`,
          one?.fee && `Fee: ${one.fee}`,
        ]
          .filter(Boolean)
          .join('\n\n'),
        url,
        tags: [...(oneDay ? [] : ['Starts']), ...(acts.some((a) => a.youth) ? ['Youth'] : [])],
      });
    }
  }
  programs.sort((x, y) => (x.firstDate ?? '9999').localeCompare(y.firstDate ?? '9999') || x.name.localeCompare(y.name));
  return { programs, events };
}
