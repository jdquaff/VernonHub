// Town news: the News section of vernon-ct.gov, read from the JSON that
// Apptegy (the Town website's platform) serves for it, into
// public/data/news.json. Called by fetch-events.mjs.
//
// If the feed can't be read, the previous news.json is left as it was.

import { writeFile } from 'node:fs/promises';
import { cleanText, get } from './fetch-util.mjs';

// Section 443059 is the Town of Vernon's "News" articles.
export const NEWS_FEED = 'https://thrillshare-cmsv2.services.thrillshare.com/api/v2/s/443059/articles';
const MAX_ITEMS = 20;

export function parseArticles(body) {
  return (body.articles ?? []).map((a) => ({
    id: String(a.id),
    title: cleanText(a.title ?? '', 200).replace(/\s+/g, ' '),
    published: new Date(a.published_at).toISOString(),
    url: a.link || `https://www.vernon-ct.gov/article/${a.id}`,
    ...(/^https:\/\//.test(a.cover_image ?? '') ? { image: a.cover_image } : {}),
    summary: cleanText(a.content || a.snippet || '', 200).replace(/\s+/g, ' '),
  }));
}

/** Fetches the feed and writes `outFile`. Returns false (and keeps the old file) on failure. */
export async function updateNews(outFile) {
  try {
    const body = await (await get(NEWS_FEED, 'application/json')).json();
    const items = parseArticles(body)
      .filter((n) => n.title && n.url && !Number.isNaN(Date.parse(n.published)))
      .sort((a, b) => b.published.localeCompare(a.published))
      .slice(0, MAX_ITEMS);
    if (!items.length) throw new Error('feed has no entries');
    await writeFile(outFile, JSON.stringify({ generatedAt: new Date().toISOString(), items }) + '\n');
    console.log(`✓ Town news: ${items.length} items`);
    return true;
  } catch (err) {
    console.warn(`✗ Town news: ${err.message} (kept the previous news.json)`);
    return false;
  }
}
